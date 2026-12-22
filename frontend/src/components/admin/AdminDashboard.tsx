"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  ExternalLink,
  FolderKanban,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  Loader2,
  LogOut,
  MessageSquareQuote,
  Mail,
  Plus,
  Save,
  Shield,
  Trash2,
  Users,
  Wrench,
} from "lucide-react";
import { clientApiFetch } from "@/lib/api";
import type {
  GalleryShotItem,
  InquiryItem,
  ProjectItem,
  ServiceItem,
  SiteContent,
  TeamMemberItem,
  TestimonialItem,
} from "@/lib/types";
import DriveImage from "@/components/DriveImage";
import DriveImageInput from "./DriveImageInput";

type TabKey =
  | "overview"
  | "home-brand"
  | "pages"
  | "services"
  | "projects"
  | "gallery"
  | "team"
  | "testimonials"
  | "inquiries"
  | "security";

interface AdminUserInfo {
  id: string;
  name: string;
  email: string;
  role: string;
  mustChangePassword?: boolean;
}

interface OverviewCounts {
  services: number;
  projects: number;
  team: number;
  testimonials: number;
  galleryShots: number;
  totalInquiries: number;
  newInquiries: number;
}

const TABS: { key: TabKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "home-brand", label: "Home, Brand & SEO", icon: Layers },
  { key: "pages", label: "Interior & PMC Pages", icon: Building2 },
  { key: "services", label: "Services", icon: Wrench },
  { key: "projects", label: "Projects", icon: FolderKanban },
  { key: "gallery", label: "3D & Site Shots", icon: ImageIcon },
  { key: "team", label: "Team", icon: Users },
  { key: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { key: "inquiries", label: "Inquiries", icon: Mail },
  { key: "security", label: "Security", icon: Shield },
];

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<AdminUserInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [counts, setCounts] = useState<OverviewCounts | null>(null);
  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [gallery, setGallery] = useState<GalleryShotItem[]>([]);
  const [team, setTeam] = useState<TeamMemberItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);

  const showToast = useCallback((type: "success" | "error", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const loadAllData = useCallback(async () => {
    try {
      const me = await clientApiFetch<{ user: AdminUserInfo }>("/api/auth/me");
      setUser(me.user);

      const [ov, sc, srv, prj, gal, tm, tst, inq] = await Promise.all([
        clientApiFetch<{ counts: OverviewCounts }>("/api/admin/overview"),
        clientApiFetch<{ siteContent: SiteContent }>("/api/admin/site-content"),
        clientApiFetch<{ items: ServiceItem[] }>("/api/admin/services"),
        clientApiFetch<{ items: ProjectItem[] }>("/api/admin/projects"),
        clientApiFetch<{ items: GalleryShotItem[] }>("/api/admin/gallery"),
        clientApiFetch<{ items: TeamMemberItem[] }>("/api/admin/team"),
        clientApiFetch<{ items: TestimonialItem[] }>("/api/admin/testimonials"),
        clientApiFetch<{ items: InquiryItem[] }>("/api/admin/inquiries"),
      ]);

      setCounts(ov.counts);
      setSiteContent(sc.siteContent);
      setServices(srv.items);
      setProjects(prj.items);
      setGallery(gal.items);
      setTeam(tm.items);
      setTestimonials(tst.items);
      setInquiries(inq.items);
    } catch {
      router.replace("/admin/login");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      if (active) {
        void loadAllData();
      }
    }, 0);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [loadAllData]);

  async function handleLogout() {
    await clientApiFetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    router.replace("/admin/login");
  }

  async function saveSiteContent(partial: Partial<SiteContent>) {
    try {
      const res = await clientApiFetch<{ siteContent: SiteContent }>("/api/admin/site-content", {
        method: "PUT",
        body: JSON.stringify(partial),
      });
      setSiteContent(res.siteContent);
      showToast("success", "Website content updated successfully.");
    } catch (err) {
      showToast("error", err instanceof Error ? err.message : "Failed to save changes");
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#34241C] text-white flex items-center justify-center gap-3">
        <Loader2 className="w-6 h-6 animate-spin text-[#d4a373]" />
        <span className="uppercase tracking-[0.18em] text-sm">Loading Divine India Homes CMS...</span>
      </div>
    );
  }

  if (!user || !siteContent) return null;

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#F0EBE5] text-[#341F16] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-68 lg:h-screen bg-[#34241C] text-white shrink-0 flex flex-col justify-between">
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
          <div className="p-5 lg:p-6 border-b border-white/10 shrink-0">
            <div className="text-xs uppercase tracking-[0.18em] text-[#d4a373]">
              Divine India Homes
            </div>
            <div className="text-lg font-normal uppercase tracking-wider mt-1">Admin Panel</div>
            <div className="text-xs text-white/60 mt-1 truncate">{user.email}</div>
          </div>

          <nav className="p-3 space-y-1 overflow-y-auto flex-1">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`w-full flex items-center justify-between px-4 py-2 text-sm rounded transition-colors cursor-pointer ${
                    active
                      ? "bg-[#805231] text-white font-medium"
                      : "text-white/75 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </span>
                  {tab.key === "inquiries" && counts && counts.newInquiries > 0 && (
                    <span className="px-2 py-0.5 text-[11px] bg-white text-[#341F16] font-semibold rounded">
                      {counts.newInquiries}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-2 shrink-0 bg-[#34241C]">
          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs uppercase tracking-widest border border-white/25 hover:border-white text-white/90 rounded"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View Live Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs uppercase tracking-widest bg-black/25 hover:bg-red-900/70 text-white/85 rounded cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 p-5 md:p-8 lg:p-10 lg:h-screen overflow-y-auto">
        {toast && (
          <div
            className={`fixed bottom-5 right-5 z-50 px-5 py-3.5 shadow-xl border flex items-center gap-2.5 text-sm ${
              toast.type === "success"
                ? "bg-emerald-950 text-emerald-100 border-emerald-500/40"
                : "bg-red-950 text-red-100 border-red-500/40"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-red-400" />
            )}
            <span>{toast.text}</span>
          </div>
        )}

        {user.mustChangePassword && activeTab !== "security" && (
          <div className="mb-6 p-4 bg-amber-100 border border-amber-400 text-amber-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-sm">
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0" />
              <span>
                You are using the default seeded password. Please update your password for security.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab("security")}
              className="px-4 py-1.5 bg-[#34241C] text-white text-xs uppercase tracking-widest cursor-pointer shrink-0"
            >
              Change Password
            </button>
          </div>
        )}

        {activeTab === "overview" && counts && (
          <div className="space-y-8">
            <div>
              <h1 className="intrio-heading text-3xl">Dashboard Overview</h1>
              <p className="text-sm text-[#341F16]/70 mt-1">
                Manage Divine India Homes website content, Google Drive media links, and client inquiries.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { label: "New Inquiries", val: counts.newInquiries },
                { label: "Total Inquiries", val: counts.totalInquiries },
                { label: "Services", val: counts.services },
                { label: "Projects", val: counts.projects },
                { label: "3D & Site Shots", val: counts.galleryShots },
                { label: "Team Members", val: counts.team },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#f7f5f3] border border-[#341F16]/12 p-5">
                  <div className="text-3xl font-normal text-[#805231]">{stat.val}</div>
                  <div className="text-xs uppercase tracking-wider text-[#341F16]/70 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#f7f5f3] border border-[#341F16]/12 p-6 space-y-3">
              <h2 className="intrio-heading text-xl">How Google Drive Image Links Work</h2>
              <p className="text-sm text-[#341F16]/80 leading-relaxed">
                No image upload library is required. Upload any photograph or 3D render to Google Drive,
                set its sharing access to <strong>&ldquo;Anyone with the link &rarr; Viewer&rdquo;</strong>,
                copy the share URL (for example{" "}
                <code className="bg-white px-1.5 py-0.5 text-xs border">
                  https://drive.google.com/file/d/FILE_ID/view?usp=sharing
                </code>
                ), and paste it into any image field in this CMS. The site automatically converts and
                renders it cleanly.
              </p>
            </div>
          </div>
        )}

        {activeTab === "home-brand" && (
          <HomeBrandEditor
            key={siteContent.brand.name + siteContent.hero.titleLine1}
            siteContent={siteContent}
            onSave={saveSiteContent}
          />
        )}

        {activeTab === "pages" && (
          <PagesEditor
            siteContent={siteContent}
            onSave={saveSiteContent}
          />
        )}

        {activeTab === "services" && (
          <ServicesManager
            items={services}
            onRefresh={loadAllData}
            showToast={showToast}
          />
        )}

        {activeTab === "projects" && (
          <ProjectsManager
            items={projects}
            onRefresh={loadAllData}
            showToast={showToast}
          />
        )}

        {activeTab === "gallery" && (
          <GalleryManager
            items={gallery}
            onRefresh={loadAllData}
            showToast={showToast}
          />
        )}

        {activeTab === "team" && (
          <TeamManager
            items={team}
            onRefresh={loadAllData}
            showToast={showToast}
          />
        )}

        {activeTab === "testimonials" && (
          <TestimonialsManager
            items={testimonials}
            onRefresh={loadAllData}
            showToast={showToast}
          />
        )}

        {activeTab === "inquiries" && (
          <InquiriesManager
            items={inquiries}
            onRefresh={loadAllData}
            showToast={showToast}
          />
        )}

        {activeTab === "security" && (
          <SecurityManager
            onChanged={loadAllData}
            showToast={showToast}
          />
        )}
      </div>
    </div>
  );
}

/* ==================== SUB-EDITORS ==================== */

function HomeBrandEditor({
  siteContent,
  onSave,
}: {
  siteContent: SiteContent;
  onSave: (partial: Partial<SiteContent>) => Promise<void>;
}) {
  const [form, setForm] = useState<SiteContent>(siteContent);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    await onSave({
      brand: form.brand,
      hero: form.hero,
      about: form.about,
      softairHighlight: form.softairHighlight,
      pmcHighlight: form.pmcHighlight,
      executionSequence: form.executionSequence,
      videoSection: form.videoSection,
      contact: form.contact,
      footer: form.footer,
      seo: form.seo,
    });
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl">
      <div className="flex items-center justify-between gap-4 sticky top-0 bg-[#F0EBE5]/95 backdrop-blur-sm py-3 z-20 border-b border-[#341F16]/15">
        <h1 className="intrio-heading text-2xl md:text-3xl">Home, Brand, Contact &amp; SEO</h1>
        <button type="submit" disabled={saving} className="btn-intrio !py-2.5 !px-6 cursor-pointer">
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {/* Brand */}
      <SectionBox title="Brand, Logo & Motto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="Brand Name"
            value={form.brand.name}
            onChange={(v) => setForm({ ...form, brand: { ...form.brand, name: v } })}
          />
          <Field
            label="Motto"
            value={form.brand.motto}
            onChange={(v) => setForm({ ...form, brand: { ...form.brand, motto: v } })}
          />
          <Field
            label="Tagline"
            value={form.brand.tagline}
            onChange={(v) => setForm({ ...form, brand: { ...form.brand, tagline: v } })}
          />
          <Field
            label="Founder / Signature Name"
            value={form.brand.signatureName}
            onChange={(v) => setForm({ ...form, brand: { ...form.brand, signatureName: v } })}
          />
        </div>
        <DriveImageInput
          label="Logo Image URL (Optional — Leave blank for DIH Monogram)"
          value={form.brand.logoUrl}
          onChange={(v) => setForm({ ...form, brand: { ...form.brand, logoUrl: v } })}
          recommendedSize="336 × 73 px (Transparent PNG / WebP)"
        />
      </SectionBox>

      {/* Hero Banner */}
      <SectionBox title="Home Hero Banner & Slides">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="Hero Title Line 1 (Left)"
            value={form.hero.titleLine1}
            onChange={(v) => setForm({ ...form, hero: { ...form.hero, titleLine1: v } })}
          />
          <Field
            label="Hero Title Line 2 (Right)"
            value={form.hero.titleLine2}
            onChange={(v) => setForm({ ...form, hero: { ...form.hero, titleLine2: v } })}
          />
        </div>
        <TextAreaField
          label="Hero Description"
          value={form.hero.description}
          onChange={(v) => setForm({ ...form, hero: { ...form.hero, description: v } })}
        />
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-wider font-semibold">Banner Slides</span>
            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  hero: {
                    ...form.hero,
                    slides: [...form.hero.slides, { imageUrl: "", caption: "" }],
                  },
                })
              }
              className="text-xs px-3 py-1 bg-[#34241C] text-white cursor-pointer"
            >
              + Add Slide
            </button>
          </div>
          {form.hero.slides.map((slide, i) => (
            <div key={i} className="p-4 bg-white border border-[#341F16]/15 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold uppercase">Slide {i + 1}</span>
                {form.hero.slides.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        hero: {
                          ...form.hero,
                          slides: form.hero.slides.filter((_, idx) => idx !== i),
                        },
                      })
                    }
                    className="text-xs text-red-700 cursor-pointer"
                  >
                    Remove
                  </button>
                )}
              </div>
              <DriveImageInput
                label="Slide Background Image (Google Drive Link)"
                value={slide.imageUrl}
                onChange={(v) => {
                  const next = [...form.hero.slides];
                  next[i] = { ...next[i], imageUrl: v };
                  setForm({ ...form, hero: { ...form.hero, slides: next } });
                }}
                recommendedSize="1920 × 1080 px (or 2000 × 1121 px, 16:9 widescreen)"
              />
              <Field
                label="Caption"
                value={slide.caption}
                onChange={(v) => {
                  const next = [...form.hero.slides];
                  next[i] = { ...next[i], caption: v };
                  setForm({ ...form, hero: { ...form.hero, slides: next } });
                }}
              />
            </div>
          ))}
        </div>
      </SectionBox>

      {/* About Us */}
      <SectionBox title="About Us Section & Counters">
        <Field
          label="Heading"
          value={form.about.heading}
          onChange={(v) => setForm({ ...form, about: { ...form.about, heading: v } })}
        />
        <TextAreaField
          label="Short Brief"
          value={form.about.shortBrief}
          onChange={(v) => setForm({ ...form, about: { ...form.about, shortBrief: v } })}
        />
        <TextAreaField
          label="Detailed Description"
          value={form.about.detailedDescription}
          onChange={(v) => setForm({ ...form, about: { ...form.about, detailedDescription: v } })}
        />
        <DriveImageInput
          label="About Portrait Image"
          value={form.about.imageUrl}
          onChange={(v) => setForm({ ...form, about: { ...form.about, imageUrl: v } })}
          recommendedSize="1000 × 1000 px (1:1 square)"
        />
        <div className="space-y-4 pt-2 border-t border-[#341F16]/10">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-wider font-semibold">
              Counters / Stats ({form.about.stats.length})
            </span>
            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  about: {
                    ...form.about,
                    stats: [...form.about.stats, { value: 0, suffix: "+", label: "" }],
                  },
                })
              }
              className="text-xs px-3 py-1 bg-[#34241C] text-white rounded cursor-pointer"
            >
              + Add Counter
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {form.about.stats.map((stat, i) => (
              <div key={i} className="p-4 bg-white border border-[#341F16]/15 space-y-3 rounded">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold uppercase text-[#805231]">
                    Counter {i + 1}
                  </span>
                  {form.about.stats.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          about: {
                            ...form.about,
                            stats: form.about.stats.filter((_, idx) => idx !== i),
                          },
                        })
                      }
                      className="text-xs text-red-700 cursor-pointer"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Field
                    label="Value"
                    type="number"
                    value={String(stat.value)}
                    onChange={(v) => {
                      const next = [...form.about.stats];
                      next[i] = { ...next[i], value: Number(v) || 0 };
                      setForm({ ...form, about: { ...form.about, stats: next } });
                    }}
                  />
                  <Field
                    label="Suffix"
                    value={stat.suffix}
                    placeholder="+"
                    onChange={(v) => {
                      const next = [...form.about.stats];
                      next[i] = { ...next[i], suffix: v };
                      setForm({ ...form, about: { ...form.about, stats: next } });
                    }}
                  />
                </div>
                <Field
                  label="Label"
                  value={stat.label}
                  placeholder="Turnkey Projects Delivered"
                  onChange={(v) => {
                    const next = [...form.about.stats];
                    next[i] = { ...next[i], label: v };
                    setForm({ ...form, about: { ...form.about, stats: next } });
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </SectionBox>

      {/* Softair & PMC Home Highlights */}
      <SectionBox title="Home Softair & PMC Highlights">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[#805231]">Softair Wing</div>
            <Field
              label="Heading"
              value={form.softairHighlight.heading}
              onChange={(v) =>
                setForm({
                  ...form,
                  softairHighlight: { ...form.softairHighlight, heading: v },
                })
              }
            />
            <TextAreaField
              label="Description"
              value={form.softairHighlight.description}
              onChange={(v) =>
                setForm({
                  ...form,
                  softairHighlight: { ...form.softairHighlight, description: v },
                })
              }
            />
            <DriveImageInput
              label="Softair Feature Image"
              value={form.softairHighlight.imageUrl}
              onChange={(v) =>
                setForm({
                  ...form,
                  softairHighlight: { ...form.softairHighlight, imageUrl: v },
                })
              }
              recommendedSize="1000 × 563 px (or 1280 × 720 px, 16:9 landscape)"
            />
          </div>

          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[#805231]">PMC Division</div>
            <Field
              label="Heading"
              value={form.pmcHighlight.heading}
              onChange={(v) =>
                setForm({
                  ...form,
                  pmcHighlight: { ...form.pmcHighlight, heading: v },
                })
              }
            />
            <TextAreaField
              label="Description"
              value={form.pmcHighlight.description}
              onChange={(v) =>
                setForm({
                  ...form,
                  pmcHighlight: { ...form.pmcHighlight, description: v },
                })
              }
            />
            <DriveImageInput
              label="PMC Feature Image"
              value={form.pmcHighlight.imageUrl}
              onChange={(v) =>
                setForm({
                  ...form,
                  pmcHighlight: { ...form.pmcHighlight, imageUrl: v },
                })
              }
              recommendedSize="1000 × 563 px (or 1280 × 720 px, 16:9 landscape)"
            />
          </div>
        </div>
      </SectionBox>

      {/* Execution Sequence */}
      <SectionBox title="Execution Sequence (4 Steps)">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {form.executionSequence.map((step, i) => (
            <div key={i} className="p-4 bg-white border border-[#341F16]/15 space-y-3">
              <div className="text-xs font-semibold uppercase text-[#805231]">
                Step {step.stepNumber}
              </div>
              <Field
                label="Title"
                value={step.title}
                onChange={(v) => {
                  const next = [...form.executionSequence];
                  next[i] = { ...next[i], title: v };
                  setForm({ ...form, executionSequence: next });
                }}
              />
              <TextAreaField
                label="Description"
                value={step.description}
                onChange={(v) => {
                  const next = [...form.executionSequence];
                  next[i] = { ...next[i], description: v };
                  setForm({ ...form, executionSequence: next });
                }}
              />
            </div>
          ))}
        </div>
      </SectionBox>

      {/* Video */}
      <SectionBox title="Video Showcase Section">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="Heading"
            value={form.videoSection.heading}
            onChange={(v) => setForm({ ...form, videoSection: { ...form.videoSection, heading: v } })}
          />
          <Field
            label="Video URL (YouTube or Google Drive Video Link)"
            value={form.videoSection.videoUrl}
            onChange={(v) => setForm({ ...form, videoSection: { ...form.videoSection, videoUrl: v } })}
          />
        </div>
        <DriveImageInput
          label="Video Thumbnail Cover Image"
          value={form.videoSection.thumbnailUrl}
          onChange={(v) =>
            setForm({ ...form, videoSection: { ...form.videoSection, thumbnailUrl: v } })
          }
          recommendedSize="1920 × 800 px (Wide banner, also used on subpage headers)"
        />
      </SectionBox>

      {/* Contact & Footer */}
      <SectionBox title="Contact Details, Footer & SEO">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="Phone No. (Primary)"
            value={form.contact.phonePrimary}
            onChange={(v) => setForm({ ...form, contact: { ...form.contact, phonePrimary: v } })}
          />
          <Field
            label="Phone No. (Secondary)"
            value={form.contact.phoneSecondary}
            onChange={(v) => setForm({ ...form, contact: { ...form.contact, phoneSecondary: v } })}
          />
          <Field
            label="Email ID (Primary)"
            value={form.contact.emailPrimary}
            onChange={(v) => setForm({ ...form, contact: { ...form.contact, emailPrimary: v } })}
          />
          <Field
            label="Email ID (Secondary)"
            value={form.contact.emailSecondary}
            onChange={(v) => setForm({ ...form, contact: { ...form.contact, emailSecondary: v } })}
          />
          <Field
            label="Office Address"
            value={form.contact.officeAddress}
            onChange={(v) => setForm({ ...form, contact: { ...form.contact, officeAddress: v } })}
          />
          <Field
            label="Working Hours"
            value={form.contact.workingHours}
            onChange={(v) => setForm({ ...form, contact: { ...form.contact, workingHours: v } })}
          />
          <Field
            label="SEO Default Title"
            value={form.seo.defaultTitle}
            onChange={(v) => setForm({ ...form, seo: { ...form.seo, defaultTitle: v } })}
          />
          <Field
            label="Footer Copyright Text"
            value={form.footer.copyrightText}
            onChange={(v) => setForm({ ...form, footer: { ...form.footer, copyrightText: v } })}
          />
        </div>
        <TextAreaField
          label="SEO Meta Description"
          value={form.seo.defaultDescription}
          onChange={(v) => setForm({ ...form, seo: { ...form.seo, defaultDescription: v } })}
        />
      </SectionBox>
    </form>
  );
}

function PagesEditor({
  siteContent,
  onSave,
}: {
  siteContent: SiteContent;
  onSave: (partial: Partial<SiteContent>) => Promise<void>;
}) {
  const [interiorPage, setInteriorPage] = useState(siteContent.interiorPage);
  const [pmcPage, setPmcPage] = useState(siteContent.pmcPage);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    await onSave({ interiorPage, pmcPage });
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl">
      <div className="flex items-center justify-between gap-4 border-b border-[#341F16]/15 pb-3">
        <h1 className="intrio-heading text-2xl md:text-3xl">Interior &amp; PMC Dedicated Pages</h1>
        <button type="submit" disabled={saving} className="btn-intrio !py-2.5 !px-6 cursor-pointer">
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : "Save Pages"}
        </button>
      </div>

      <SectionBox title="Interior Page (Softair & About Us)">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="Page Hero Title"
            value={interiorPage.heroTitle}
            onChange={(v) => setInteriorPage({ ...interiorPage, heroTitle: v })}
          />
          <Field
            label="Page Hero Subtitle"
            value={interiorPage.heroSubtitle}
            onChange={(v) => setInteriorPage({ ...interiorPage, heroSubtitle: v })}
          />
        </div>
        <DriveImageInput
          label="Interior Page Banner Image"
          value={interiorPage.heroImageUrl}
          onChange={(v) => setInteriorPage({ ...interiorPage, heroImageUrl: v })}
          recommendedSize="1920 × 800 px (Wide banner)"
        />
        <Field
          label="Softair Section Title"
          value={interiorPage.softairTitle}
          onChange={(v) => setInteriorPage({ ...interiorPage, softairTitle: v })}
        />
        <TextAreaField
          label="Softair Description"
          value={interiorPage.softairDescription}
          onChange={(v) => setInteriorPage({ ...interiorPage, softairDescription: v })}
        />
        <DriveImageInput
          label="Softair Section Image"
          value={interiorPage.softairImageUrl}
          onChange={(v) => setInteriorPage({ ...interiorPage, softairImageUrl: v })}
          recommendedSize="1000 × 563 px (or 1280 × 720 px, 16:9 landscape)"
        />
        <Field
          label="Interior About Heading"
          value={interiorPage.aboutHeading}
          onChange={(v) => setInteriorPage({ ...interiorPage, aboutHeading: v })}
        />
        <TextAreaField
          label="Interior About Description"
          value={interiorPage.aboutDescription}
          onChange={(v) => setInteriorPage({ ...interiorPage, aboutDescription: v })}
        />
        <DriveImageInput
          label="Interior About Image"
          value={interiorPage.aboutImageUrl}
          onChange={(v) => setInteriorPage({ ...interiorPage, aboutImageUrl: v })}
          recommendedSize="1000 × 1000 px (1:1 square)"
        />
      </SectionBox>

      <SectionBox title="PMC Page (Project Management Consultancy)">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="PMC Hero Title"
            value={pmcPage.heroTitle}
            onChange={(v) => setPmcPage({ ...pmcPage, heroTitle: v })}
          />
          <Field
            label="PMC Hero Subtitle"
            value={pmcPage.heroSubtitle}
            onChange={(v) => setPmcPage({ ...pmcPage, heroSubtitle: v })}
          />
        </div>
        <DriveImageInput
          label="PMC Page Banner Image"
          value={pmcPage.heroImageUrl}
          onChange={(v) => setPmcPage({ ...pmcPage, heroImageUrl: v })}
          recommendedSize="1920 × 800 px (Wide banner)"
        />
        <Field
          label="PMC Overview Title"
          value={pmcPage.overviewTitle}
          onChange={(v) => setPmcPage({ ...pmcPage, overviewTitle: v })}
        />
        <TextAreaField
          label="PMC Overview Description"
          value={pmcPage.overviewDescription}
          onChange={(v) => setPmcPage({ ...pmcPage, overviewDescription: v })}
        />
        <DriveImageInput
          label="PMC Overview Image"
          value={pmcPage.overviewImageUrl}
          onChange={(v) => setPmcPage({ ...pmcPage, overviewImageUrl: v })}
          recommendedSize="1000 × 563 px (or 1280 × 720 px, 16:9 landscape)"
        />
      </SectionBox>
    </form>
  );
}

function ServicesManager({
  items,
  onRefresh,
  showToast,
}: {
  items: ServiceItem[];
  onRefresh: () => Promise<void>;
  showToast: (t: "success" | "error", msg: string) => void;
}) {
  const [title, setTitle] = useState("");
  const [division, setDivision] = useState<"PMC" | "Softair">("Softair");
  const [shortDescription, setShortDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [highlightsStr, setHighlightsStr] = useState("");

  async function addService(e: FormEvent) {
    e.preventDefault();
    try {
      await clientApiFetch("/api/admin/services", {
        method: "POST",
        body: JSON.stringify({
          title,
          division,
          shortDescription,
          fullDescription: shortDescription,
          imageUrl,
          highlights: highlightsStr
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          order: items.length + 1,
          isFeatured: true,
        }),
      });
      setTitle("");
      setShortDescription("");
      setImageUrl("");
      setHighlightsStr("");
      showToast("success", "Service added");
      await onRefresh();
    } catch (err) {
      showToast("error", err instanceof Error ? err.message : "Failed to add service");
    }
  }

  async function deleteService(id: string) {
    try {
      await clientApiFetch(`/api/admin/services/${id}`, { method: "DELETE" });
      showToast("success", "Service deleted");
      await onRefresh();
    } catch {
      showToast("error", "Delete failed");
    }
  }

  return (
    <div className="space-y-8 max-w-5xl">
      <h1 className="intrio-heading text-2xl md:text-3xl">Manage Services</h1>

      <form onSubmit={addService} className="bg-[#f7f5f3] border border-[#341F16]/15 p-6 space-y-4">
        <div className="text-xs uppercase tracking-widest font-semibold text-[#805231]">Add New Service</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Service Title *" value={title} onChange={setTitle} required />
          <div>
            <label className="block text-xs uppercase tracking-[0.12em] text-[#341F16]/80 mb-1.5">
              Division
            </label>
            <select
              value={division}
              onChange={(e) => setDivision(e.target.value as "PMC" | "Softair")}
              className="w-full bg-white border border-[#341F16]/20 px-3.5 py-2.5 text-sm"
            >
              <option value="Softair">Softair (Interior)</option>
              <option value="PMC">PMC</option>
            </select>
          </div>
        </div>
        <TextAreaField label="Description *" value={shortDescription} onChange={setShortDescription} required />
        <Field
          label="Highlights (comma separated)"
          value={highlightsStr}
          onChange={setHighlightsStr}
          placeholder="Space Planning, BOQ Audit, 3D Visualization"
        />
        <DriveImageInput
          label="Service Cover Image (Google Drive Link) *"
          value={imageUrl}
          onChange={setImageUrl}
          recommendedSize="1000 × 1350 px (Portrait 3:4 for Home carousel & Services page)"
        />
        <button type="submit" className="btn-intrio !py-2.5 !px-6 cursor-pointer">
          <Plus className="w-4 h-4" />
          Add Service
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item) => (
          <div key={item._id} className="bg-[#f7f5f3] border border-[#341F16]/15 p-4 flex gap-4">
            <div className="w-24 h-20 bg-[#34241C] shrink-0 overflow-hidden rounded">
              <DriveImage src={item.imageUrl} alt={item.title} width={300} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[11px] uppercase tracking-widest text-[#805231]">
                {item.division === "PMC" ? "PMC" : "Softair (Interior)"}
              </div>
              <div className="font-medium truncate">{item.title}</div>
              <p className="text-xs text-[#341F16]/70 line-clamp-2 mt-1">{item.shortDescription}</p>
            </div>
            <button
              type="button"
              onClick={() => deleteService(item._id)}
              aria-label="Delete service"
              className="text-red-700 hover:text-red-900 p-1 self-start cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectsManager({
  items,
  onRefresh,
  showToast,
}: {
  items: ProjectItem[];
  onRefresh: () => Promise<void>;
  showToast: (t: "success" | "error", msg: string) => void;
}) {
  const [title, setTitle] = useState("");
  const [division, setDivision] = useState<"interior" | "pmc">("interior");
  const [location, setLocation] = useState("");
  const [area, setArea] = useState("");
  const [year, setYear] = useState("2025");
  const [tagsStr, setTagsStr] = useState("");
  const [description, setDescription] = useState("");
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [isFeaturedOnHome, setIsFeaturedOnHome] = useState(true);

  async function addProject(e: FormEvent) {
    e.preventDefault();
    try {
      await clientApiFetch("/api/admin/projects", {
        method: "POST",
        body: JSON.stringify({
          title,
          division,
          location,
          area,
          year,
          tags: tagsStr
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
          description,
          coverImageUrl,
          isFeaturedOnHome,
          order: items.length + 1,
        }),
      });
      setTitle("");
      setLocation("");
      setArea("");
      setTagsStr("");
      setDescription("");
      setCoverImageUrl("");
      showToast("success", "Project created");
      await onRefresh();
    } catch (err) {
      showToast("error", err instanceof Error ? err.message : "Failed to add project");
    }
  }

  async function deleteProject(id: string) {
    try {
      await clientApiFetch(`/api/admin/projects/${id}`, { method: "DELETE" });
      showToast("success", "Project deleted");
      await onRefresh();
    } catch {
      showToast("error", "Failed to delete project");
    }
  }

  return (
    <div className="space-y-8 max-w-5xl">
      <h1 className="intrio-heading text-2xl md:text-3xl">Manage Projects (Interior &amp; PMC)</h1>

      <form onSubmit={addProject} className="bg-[#f7f5f3] border border-[#341F16]/15 p-6 space-y-4">
        <div className="text-xs uppercase tracking-widest font-semibold text-[#805231]">Add New Project</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Field label="Project Title *" value={title} onChange={setTitle} required />
          <div>
            <label className="block text-xs uppercase tracking-[0.12em] text-[#341F16]/80 mb-1.5">
              Division *
            </label>
            <select
              value={division}
              onChange={(e) => setDivision(e.target.value as "interior" | "pmc")}
              className="w-full bg-white border border-[#341F16]/20 px-3.5 py-2.5 text-sm"
            >
              <option value="interior">Interior (Softair)</option>
              <option value="pmc">PMC</option>
            </select>
          </div>
          <Field label="Location" value={location} onChange={setLocation} placeholder="Gurugram, Delhi NCR" />
          <Field label="Area" value={area} onChange={setArea} placeholder="5,200 Sq. Ft." />
          <Field label="Year" value={year} onChange={setYear} placeholder="2025" />
          <Field label="Tags (comma separated)" value={tagsStr} onChange={setTagsStr} placeholder="Villa, Softair, Turnkey" />
        </div>
        <TextAreaField label="Project Description" value={description} onChange={setDescription} />
        <DriveImageInput
          label="Cover Image (Google Drive Link) *"
          value={coverImageUrl}
          onChange={setCoverImageUrl}
          recommendedSize="1000 × 563 px (or 1200 × 675 px, 16:9 landscape)"
        />
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={isFeaturedOnHome}
            onChange={(e) => setIsFeaturedOnHome(e.target.checked)}
          />
          Feature in &ldquo;Latest Projects&rdquo; on Home Page
        </label>
        <button type="submit" className="btn-intrio !py-2.5 !px-6 cursor-pointer">
          <Plus className="w-4 h-4" />
          Add Project
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item) => (
          <div key={item._id} className="bg-[#f7f5f3] border border-[#341F16]/15 p-4 flex gap-4">
            <div className="w-28 h-20 bg-[#34241C] shrink-0 overflow-hidden rounded">
              <DriveImage src={item.coverImageUrl} alt={item.title} width={400} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[11px] uppercase tracking-widest text-[#805231]">
                {item.division === "pmc" ? "PMC" : "Interior"} &bull; {item.location || "India"}
              </div>
              <div className="font-medium truncate">{item.title}</div>
              <div className="text-xs text-[#341F16]/65 mt-1">
                {item.area} {item.isFeaturedOnHome ? "• Featured on Home" : ""}
              </div>
            </div>
            <button
              type="button"
              onClick={() => deleteProject(item._id)}
              aria-label="Delete project"
              className="text-red-700 hover:text-red-900 p-1 self-start cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function GalleryManager({
  items,
  onRefresh,
  showToast,
}: {
  items: GalleryShotItem[];
  onRefresh: () => Promise<void>;
  showToast: (t: "success" | "error", msg: string) => void;
}) {
  const [title, setTitle] = useState("");
  const [section, setSection] = useState<"interior-3d" | "pmc-shots">("interior-3d");
  const [category, setCategory] = useState("3D Render");
  const [caption, setCaption] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  async function addShot(e: FormEvent) {
    e.preventDefault();
    try {
      await clientApiFetch("/api/admin/gallery", {
        method: "POST",
        body: JSON.stringify({
          title,
          section,
          category,
          caption,
          imageUrl,
          order: items.length + 1,
        }),
      });
      setTitle("");
      setCaption("");
      setImageUrl("");
      showToast("success", "Gallery shot added");
      await onRefresh();
    } catch (err) {
      showToast("error", err instanceof Error ? err.message : "Failed to add shot");
    }
  }

  async function deleteShot(id: string) {
    try {
      await clientApiFetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
      showToast("success", "Removed");
      await onRefresh();
    } catch {
      showToast("error", "Delete failed");
    }
  }

  return (
    <div className="space-y-8 max-w-5xl">
      <h1 className="intrio-heading text-2xl md:text-3xl">3D &amp; Work / PMC Images &amp; Shots</h1>

      <form onSubmit={addShot} className="bg-[#f7f5f3] border border-[#341F16]/15 p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Field label="Title *" value={title} onChange={setTitle} required />
          <div>
            <label className="block text-xs uppercase tracking-[0.12em] text-[#341F16]/80 mb-1.5">
              Target Section *
            </label>
            <select
              value={section}
              onChange={(e) => setSection(e.target.value as "interior-3d" | "pmc-shots")}
              className="w-full bg-white border border-[#341F16]/20 px-3.5 py-2.5 text-sm"
            >
              <option value="interior-3d">Interior — 3D &amp; Work</option>
              <option value="pmc-shots">PMC — Images &amp; Shots</option>
            </select>
          </div>
          <Field label="Category Tag" value={category} onChange={setCategory} placeholder="3D Render / Site Audit" />
        </div>
        <Field label="Caption" value={caption} onChange={setCaption} />
        <DriveImageInput
          label="Image (Google Drive Link) *"
          value={imageUrl}
          onChange={setImageUrl}
          recommendedSize={
            section === "interior-3d"
              ? "2000 × 1271 px (or 1600 × 1000 px, Landscape)"
              : "1000 × 563 px (or 1280 × 720 px, 16:9 Landscape)"
          }
        />
        <button type="submit" className="btn-intrio !py-2.5 !px-6 cursor-pointer">
          <Plus className="w-4 h-4" />
          Add Visual Shot
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((shot) => (
          <div key={shot._id} className="bg-[#f7f5f3] border border-[#341F16]/15 overflow-hidden rounded">
            <div className="aspect-[4/3] bg-[#34241C] relative">
              <DriveImage src={shot.imageUrl} alt={shot.title} width={500} className="w-full h-full object-cover" />
              <span className="absolute top-2 left-2 intrio-blur-tag text-[10px] uppercase">
                {shot.section === "interior-3d" ? "Interior 3D & Work" : "PMC Shot"}
              </span>
            </div>
            <div className="p-3.5 flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="font-medium text-sm truncate">{shot.title}</div>
                <div className="text-xs text-[#805231]">{shot.category}</div>
              </div>
              <button
                type="button"
                onClick={() => deleteShot(shot._id)}
                className="text-red-700 hover:text-red-900 p-1 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TeamManager({
  items,
  onRefresh,
  showToast,
}: {
  items: TeamMemberItem[];
  onRefresh: () => Promise<void>;
  showToast: (t: "success" | "error", msg: string) => void;
}) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [division, setDivision] = useState<"interior" | "pmc" | "leadership">("interior");
  const [experience, setExperience] = useState("");
  const [bio, setBio] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  async function addMember(e: FormEvent) {
    e.preventDefault();
    try {
      await clientApiFetch("/api/admin/team", {
        method: "POST",
        body: JSON.stringify({
          name,
          role,
          division,
          experience,
          bio,
          imageUrl,
          order: items.length + 1,
        }),
      });
      setName("");
      setRole("");
      setExperience("");
      setBio("");
      setImageUrl("");
      showToast("success", "Team member added");
      await onRefresh();
    } catch (err) {
      showToast("error", err instanceof Error ? err.message : "Failed to add member");
    }
  }

  async function deleteMember(id: string) {
    try {
      await clientApiFetch(`/api/admin/team/${id}`, { method: "DELETE" });
      showToast("success", "Member removed");
      await onRefresh();
    } catch {
      showToast("error", "Delete failed");
    }
  }

  return (
    <div className="space-y-8 max-w-5xl">
      <h1 className="intrio-heading text-2xl md:text-3xl">Manage Team Members</h1>

      <form onSubmit={addMember} className="bg-[#f7f5f3] border border-[#341F16]/15 p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Full Name *" value={name} onChange={setName} required />
          <Field label="Role / Designation *" value={role} onChange={setRole} required />
          <div>
            <label className="block text-xs uppercase tracking-[0.12em] text-[#341F16]/80 mb-1.5">
              Division
            </label>
            <select
              value={division}
              onChange={(e) => setDivision(e.target.value as "interior" | "pmc" | "leadership")}
              className="w-full bg-white border border-[#341F16]/20 px-3.5 py-2.5 text-sm"
            >
              <option value="interior">Interior (Softair)</option>
              <option value="pmc">PMC</option>
              <option value="leadership">Leadership (Both Pages)</option>
            </select>
          </div>
          <Field label="Experience" value={experience} onChange={setExperience} placeholder="12+ Years" />
        </div>
        <TextAreaField label="Bio" value={bio} onChange={setBio} />
        <DriveImageInput
          label="Portrait Photo (Google Drive Link) *"
          value={imageUrl}
          onChange={setImageUrl}
          recommendedSize="500 × 500 px (or 700 × 700 px, 1:1 square)"
        />
        <button type="submit" className="btn-intrio !py-2.5 !px-6 cursor-pointer">
          <Plus className="w-4 h-4" />
          Add Team Member
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map((m) => (
          <div key={m._id} className="bg-[#f7f5f3] border border-[#341F16]/15 p-4 flex gap-3 items-start">
            <div className="w-16 h-16 bg-[#34241C] shrink-0 overflow-hidden rounded">
              <DriveImage src={m.imageUrl} alt={m.name} width={300} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] uppercase tracking-widest text-[#805231]">{m.division}</div>
              <div className="font-medium text-sm truncate">{m.name}</div>
              <div className="text-xs text-[#341F16]/70 truncate">{m.role}</div>
            </div>
            <button type="button" onClick={() => deleteMember(m._id)} className="text-red-700 cursor-pointer">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function TestimonialsManager({
  items,
  onRefresh,
  showToast,
}: {
  items: TestimonialItem[];
  onRefresh: () => Promise<void>;
  showToast: (t: "success" | "error", msg: string) => void;
}) {
  const [quote, setQuote] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [location, setLocation] = useState("");
  const [projectType, setProjectType] = useState("");

  async function addTestimonial(e: FormEvent) {
    e.preventDefault();
    try {
      await clientApiFetch("/api/admin/testimonials", {
        method: "POST",
        body: JSON.stringify({
          quote,
          authorName,
          location,
          projectType,
          rating: 5,
          order: items.length + 1,
          isActive: true,
        }),
      });
      setQuote("");
      setAuthorName("");
      setLocation("");
      setProjectType("");
      showToast("success", "Testimonial added");
      await onRefresh();
    } catch (err) {
      showToast("error", err instanceof Error ? err.message : "Failed to add testimonial");
    }
  }

  async function deleteItem(id: string) {
    try {
      await clientApiFetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
      showToast("success", "Removed");
      await onRefresh();
    } catch {
      showToast("error", "Delete failed");
    }
  }

  return (
    <div className="space-y-8 max-w-5xl">
      <h1 className="intrio-heading text-2xl md:text-3xl">Manage Testimonials</h1>

      <form onSubmit={addTestimonial} className="bg-[#f7f5f3] border border-[#341F16]/15 p-6 space-y-4">
        <TextAreaField label="Client Quote *" value={quote} onChange={setQuote} required />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Field label="Client Name *" value={authorName} onChange={setAuthorName} required />
          <Field label="City / Location" value={location} onChange={setLocation} />
          <Field label="Project Type" value={projectType} onChange={setProjectType} placeholder="Softair / PMC" />
        </div>
        <button type="submit" className="btn-intrio !py-2.5 !px-6 cursor-pointer">
          <Plus className="w-4 h-4" />
          Add Testimonial
        </button>
      </form>

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item._id} className="bg-[#f7f5f3] border border-[#341F16]/15 p-5 flex justify-between gap-4">
            <div>
              <p className="text-sm italic">&ldquo;{item.quote}&rdquo;</p>
              <div className="text-xs text-[#805231] font-semibold mt-2">
                {item.authorName} &bull; {item.location} ({item.projectType})
              </div>
            </div>
            <button type="button" onClick={() => deleteItem(item._id)} className="text-red-700 cursor-pointer shrink-0">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function InquiriesManager({
  items,
  onRefresh,
  showToast,
}: {
  items: InquiryItem[];
  onRefresh: () => Promise<void>;
  showToast: (t: "success" | "error", msg: string) => void;
}) {
  async function updateStatus(id: string, status: InquiryItem["status"]) {
    try {
      await clientApiFetch(`/api/admin/inquiries/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      showToast("success", "Inquiry status updated");
      await onRefresh();
    } catch {
      showToast("error", "Failed to update inquiry");
    }
  }

  async function deleteInquiry(id: string) {
    try {
      await clientApiFetch(`/api/admin/inquiries/${id}`, { method: "DELETE" });
      showToast("success", "Inquiry deleted");
      await onRefresh();
    } catch {
      showToast("error", "Delete failed");
    }
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <h1 className="intrio-heading text-2xl md:text-3xl">Client Inquiries ({items.length})</h1>

      {items.length === 0 ? (
        <div className="bg-[#f7f5f3] border border-[#341F16]/15 p-10 text-center text-sm text-[#341F16]/60">
          No inquiries submitted yet. Submissions from the Home and Contact Us query forms will appear here.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((inq) => (
            <div key={inq._id} className="bg-[#f7f5f3] border border-[#341F16]/15 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#341F16]/10 pb-3">
                <div>
                  <span className="px-2.5 py-0.5 text-xs uppercase tracking-widest bg-[#805231] text-white mr-2">
                    {inq.inquiryType}
                  </span>
                  <strong className="text-base">{inq.name}</strong>
                  <span className="text-xs text-[#341F16]/60 ml-3">
                    {new Date(inq.createdAt).toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={inq.status}
                    onChange={(e) => updateStatus(inq._id, e.target.value as InquiryItem["status"])}
                    className="bg-white border border-[#341F16]/20 px-2.5 py-1 text-xs uppercase tracking-wider"
                  >
                    <option value="new">New</option>
                    <option value="in-review">In Review</option>
                    <option value="contacted">Contacted</option>
                    <option value="closed">Closed</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => deleteInquiry(inq._id)}
                    className="text-red-700 hover:text-red-900 p-1 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-[#341F16]/60">Contact:</span>{" "}
                  <a href={`tel:${inq.contact}`} className="font-medium hover:text-[#805231]">
                    {inq.contact || "—"}
                  </a>
                </div>
                <div>
                  <span className="text-[#341F16]/60">Email ID:</span>{" "}
                  <span>{inq.email || "—"}</span>
                </div>
              </div>

              {(inq.projectType || inq.propertySize || inq.designStyle || inq.timeline || inq.budgetRange || (inq.additionalServices && inq.additionalServices.length > 0)) && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs bg-white p-3.5 border border-[#341F16]/10">
                  {inq.projectType && <div><strong>Project:</strong> {inq.projectType}</div>}
                  {inq.propertySize && <div><strong>Size:</strong> {inq.propertySize}</div>}
                  {inq.designStyle && <div><strong>Style:</strong> {inq.designStyle}</div>}
                  {inq.timeline && <div><strong>Timeline:</strong> {inq.timeline}</div>}
                  {inq.budgetRange && <div><strong>Budget:</strong> {inq.budgetRange}</div>}
                  {inq.additionalServices && inq.additionalServices.length > 0 && (
                    <div className="col-span-full">
                      <strong>Services:</strong> {inq.additionalServices.join(", ")}
                    </div>
                  )}
                </div>
              )}

              {inq.message && (
                <p className="text-sm text-[#341F16]/85 bg-white p-3.5 border border-[#341F16]/10">
                  {inq.message}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SecurityManager({
  onChanged,
  showToast,
}: {
  onChanged: () => Promise<void>;
  showToast: (t: "success" | "error", msg: string) => void;
}) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      showToast("error", "New passwords do not match");
      return;
    }
    setSaving(true);
    try {
      await clientApiFetch("/api/auth/change-password", {
        method: "POST",
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      showToast("success", "Password updated and active sessions rotated securely.");
      await onChanged();
    } catch (err) {
      showToast("error", err instanceof Error ? err.message : "Failed to update password");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-xl space-y-6">
      <h1 className="intrio-heading text-2xl md:text-3xl">Admin Account Security</h1>
      <form onSubmit={handleSubmit} className="bg-[#f7f5f3] border border-[#341F16]/15 p-6 space-y-4">
        <Field
          label="Current Password *"
          type="password"
          value={currentPassword}
          onChange={setCurrentPassword}
          required
        />
        <Field
          label="New Password (min 8 chars, upper, lower & number) *"
          type="password"
          value={newPassword}
          onChange={setNewPassword}
          required
        />
        <Field
          label="Confirm New Password *"
          type="password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          required
        />
        <button type="submit" disabled={saving} className="btn-intrio cursor-pointer">
          <Shield className="w-4 h-4" />
          {saving ? "Updating..." : "Update Password"}
        </button>
      </form>
    </div>
  );
}

/* ==================== FORM PRIMITIVES ==================== */

function SectionBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#f7f5f3] border border-[#341F16]/15 p-6 space-y-5">
      <h2 className="intrio-heading text-lg pb-3 border-b border-[#341F16]/12">{title}</h2>
      {children}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder = "",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-[0.12em] text-[#341F16]/80 font-medium mb-1.5">
        {label}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-white border border-[#341F16]/20 px-3.5 py-2.5 text-sm text-[#341F16] focus:outline-none focus:border-[#805231]"
      />
    </div>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  required = false,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-[0.12em] text-[#341F16]/80 font-medium mb-1.5">
        {label}
      </label>
      <textarea
        rows={3}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-white border border-[#341F16]/20 px-3.5 py-2.5 text-sm text-[#341F16] focus:outline-none focus:border-[#805231]"
      />
    </div>
  );
}
