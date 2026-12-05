import crypto from 'node:crypto';
import express from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import AdminUser from '../models/AdminUser.js';
import RefreshToken from '../models/RefreshToken.js';
import { csrfGuard, requireAdmin, requireAuth } from '../middleware/auth.js';
import { loginLimiter } from '../middleware/rateLimiter.js';
import { validateBody } from '../middleware/validate.js';
import {
  clearAuthCookies,
  generateAccessToken,
  generateRefreshToken,
  hashToken,
  setAuthCookies,
  verifyRefreshToken,
} from '../utils/tokens.js';

const router = express.Router();

const loginSchema = z.object({
  email: z.string().email('Valid email address is required'),
  password: z.string().min(6, 'Password is required'),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z
    .string()
    .min(8, 'New password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Must contain at least one number'),
});

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_DURATION_MS = 15 * 60 * 1000;

router.post('/login', csrfGuard, loginLimiter, validateBody(loginSchema), async (req, res) => {
  try {
    const email = req.validatedBody.email.toLowerCase().trim();
    const { password } = req.validatedBody;

    const user = await AdminUser.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    if (user.isLocked()) {
      const minutesLeft = Math.ceil((user.lockUntil.getTime() - Date.now()) / 60000);
      return res.status(423).json({
        error: `Account temporarily locked due to multiple failed attempts. Try again in ${minutesLeft} minute(s).`,
      });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      user.failedLoginAttempts += 1;
      if (user.failedLoginAttempts >= MAX_FAILED_ATTEMPTS) {
        user.lockUntil = new Date(Date.now() + LOCK_DURATION_MS);
      }
      await user.save();
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    user.failedLoginAttempts = 0;
    user.lockUntil = null;
    user.lastLoginAt = new Date();
    await user.save();

    const family = crypto.randomUUID();
    const accessToken = generateAccessToken(user);
    const { token: refreshToken, expiresAt } = generateRefreshToken(user, family);

    await RefreshToken.create({
      userId: user._id,
      tokenHash: hashToken(refreshToken),
      family,
      expiresAt,
      ip: req.ip || '',
      userAgent: req.get('user-agent') || '',
    });

    setAuthCookies(res, accessToken, refreshToken);

    return res.json({
      user: {
        id: String(user._id),
        name: user.name,
        email: user.email,
        role: user.role,
        mustChangePassword: user.mustChangePassword,
        lastLoginAt: user.lastLoginAt,
      },
    });
  } catch (error) {
    console.error('[Auth Login Error]', error);
    return res.status(500).json({ error: 'Authentication service error' });
  }
});

router.post('/refresh', csrfGuard, async (req, res) => {
  try {
    const rawRefresh = req.cookies?.dih_refresh_token;
    if (!rawRefresh) {
      return res.status(401).json({ error: 'Refresh token missing' });
    }

    let decoded;
    try {
      decoded = verifyRefreshToken(rawRefresh);
    } catch {
      clearAuthCookies(res);
      return res.status(401).json({ error: 'Invalid or expired refresh token' });
    }

    const incomingHash = hashToken(rawRefresh);
    const stored = await RefreshToken.findOne({ tokenHash: incomingHash });

    if (!stored) {
      clearAuthCookies(res);
      return res.status(401).json({ error: 'Session not recognized' });
    }

    if (stored.revokedAt) {
      await RefreshToken.updateMany(
        { family: stored.family, revokedAt: null },
        { $set: { revokedAt: new Date() } }
      );
      clearAuthCookies(res);
      return res.status(401).json({ error: 'Token reuse detected. Please log in again.' });
    }

    const user = await AdminUser.findById(stored.userId);
    if (!user) {
      clearAuthCookies(res);
      return res.status(401).json({ error: 'Account no longer exists' });
    }

    const newAccessToken = generateAccessToken(user);
    const { token: newRefreshToken, expiresAt } = generateRefreshToken(user, stored.family);
    const newHash = hashToken(newRefreshToken);

    stored.revokedAt = new Date();
    stored.replacedByHash = newHash;
    await stored.save();

    await RefreshToken.create({
      userId: user._id,
      tokenHash: newHash,
      family: stored.family,
      expiresAt,
      ip: req.ip || '',
      userAgent: req.get('user-agent') || '',
    });

    setAuthCookies(res, newAccessToken, newRefreshToken);

    return res.json({
      user: {
        id: String(user._id),
        name: user.name,
        email: user.email,
        role: user.role,
        mustChangePassword: user.mustChangePassword,
        lastLoginAt: user.lastLoginAt,
      },
    });
  } catch (error) {
    console.error('[Auth Refresh Error]', error);
    return res.status(500).json({ error: 'Failed to refresh session' });
  }
});

router.post('/logout', csrfGuard, async (req, res) => {
  try {
    const rawRefresh = req.cookies?.dih_refresh_token;
    if (rawRefresh) {
      await RefreshToken.findOneAndUpdate(
        { tokenHash: hashToken(rawRefresh), revokedAt: null },
        { $set: { revokedAt: new Date() } }
      );
    }
    clearAuthCookies(res);
    return res.json({ success: true });
  } catch (error) {
    console.error('[Auth Logout Error]', error);
    clearAuthCookies(res);
    return res.json({ success: true });
  }
});

router.get('/me', requireAuth, requireAdmin, async (req, res) => {
  try {
    const user = await AdminUser.findById(req.user.id).select('-passwordHash');
    if (!user) {
      return res.status(404).json({ error: 'Admin user not found' });
    }
    return res.json({
      user: {
        id: String(user._id),
        name: user.name,
        email: user.email,
        role: user.role,
        mustChangePassword: user.mustChangePassword,
        lastLoginAt: user.lastLoginAt,
      },
    });
  } catch {
    return res.status(500).json({ error: 'Failed to load profile' });
  }
});

router.post(
  '/change-password',
  csrfGuard,
  requireAuth,
  requireAdmin,
  validateBody(changePasswordSchema),
  async (req, res) => {
    try {
      const { currentPassword, newPassword } = req.validatedBody;
      const user = await AdminUser.findById(req.user.id);
      if (!user) {
        return res.status(404).json({ error: 'Admin user not found' });
      }

      const valid = await bcrypt.compare(currentPassword, user.passwordHash);
      if (!valid) {
        return res.status(400).json({ error: 'Current password is incorrect' });
      }

      user.passwordHash = await bcrypt.hash(newPassword, 12);
      user.mustChangePassword = false;
      await user.save();

      await RefreshToken.updateMany(
        { userId: user._id, revokedAt: null },
        { $set: { revokedAt: new Date() } }
      );

      const family = crypto.randomUUID();
      const accessToken = generateAccessToken(user);
      const { token: refreshToken, expiresAt } = generateRefreshToken(user, family);

      await RefreshToken.create({
        userId: user._id,
        tokenHash: hashToken(refreshToken),
        family,
        expiresAt,
        ip: req.ip || '',
        userAgent: req.get('user-agent') || '',
      });

      setAuthCookies(res, accessToken, refreshToken);

      return res.json({ success: true, message: 'Password updated successfully' });
    } catch (error) {
      console.error('[Change Password Error]', error);
      return res.status(500).json({ error: 'Failed to update password' });
    }
  }
);

export default router;
