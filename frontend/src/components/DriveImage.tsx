"use client";

import { useMemo, useState } from "react";
import { resolveDriveImageCandidates } from "@/lib/drive";

interface DriveImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  width?: number;
  priority?: boolean;
}

export default function DriveImage({
  src,
  alt,
  className = "",
  width = 1600,
  priority = false,
}: DriveImageProps) {
  const candidates = useMemo(() => resolveDriveImageCandidates(src, width), [src, width]);
  const mediaKey = `${src ?? ""}::${width}`;
  const [attempt, setAttempt] = useState<{ key: string; index: number }>({
    key: mediaKey,
    index: 0,
  });

  const attemptIndex = attempt.key === mediaKey ? attempt.index : 0;
  const activeSrc = candidates[attemptIndex];

  if (!activeSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-[#433027] text-white/60 text-xs uppercase tracking-widest ${className}`}
      >
        <span>Divine India Homes</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={activeSrc}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => {
        setAttempt((prev) => {
          const current = prev.key === mediaKey ? prev.index : 0;
          return {
            key: mediaKey,
            index: current < candidates.length - 1 ? current + 1 : candidates.length,
          };
        });
      }}
    />
  );
}
