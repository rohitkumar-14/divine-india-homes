"use client";

import DriveImage from "@/components/DriveImage";
import { extractDriveFileId } from "@/lib/drive";

interface DriveImageInputProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  recommendedSize?: string;
  placeholder?: string;
}

export default function DriveImageInput({
  label,
  value,
  onChange,
  recommendedSize,
  placeholder = "https://drive.google.com/file/d/FILE_ID/view?usp=sharing",
}: DriveImageInputProps) {
  const driveId = extractDriveFileId(value);

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="block text-xs uppercase tracking-[0.12em] text-[#341F16]/80 font-medium">
          {label}
        </label>
        <div className="flex flex-wrap items-center gap-1.5">
          {recommendedSize && (
            <span className="text-[11px] px-2 py-0.5 bg-[#805231]/10 text-[#805231] border border-[#805231]/25 font-medium">
              Size: {recommendedSize}
            </span>
          )}
          {driveId && (
            <span className="text-[11px] px-2 py-0.5 bg-emerald-100 text-emerald-800 border border-emerald-300">
              Google Drive ID: {driveId.slice(0, 12)}...
            </span>
          )}
        </div>
      </div>

      <div className="flex gap-3 items-start">
        <div className="flex-1">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full bg-white border border-[#341F16]/20 px-3.5 py-2.5 text-sm text-[#341F16] focus:outline-none focus:border-[#805231]"
          />
          <p className="text-[11px] text-[#341F16]/55 mt-1">
            Paste a Google Drive share link (&ldquo;Anyone with the link&rdquo;) or direct image URL.
          </p>
        </div>

        <div className="w-20 h-14 shrink-0 border border-[#341F16]/20 bg-[#34241C] overflow-hidden rounded">
          {value ? (
            <DriveImage
              src={value}
              alt={label}
              width={320}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[10px] text-white/40 uppercase">
              No Img
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
