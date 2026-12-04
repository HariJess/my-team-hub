"use client";

import { useEffect, useRef } from "react";
import { Download, X } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";

interface Props {
  open: boolean;
  onClose: () => void;
  shareUrl: string;
  title?: string;
  subtitle?: string;
  filename?: string;
}

export function QrModal({ open, onClose, shareUrl, title, subtitle, filename = "qr-code.png" }: Props) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    // Lock body scroll while open
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!open) return null;

  const download = () => {
    const canvas = wrapperRef.current?.querySelector("canvas");
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = filename;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="QR code"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm rounded-[var(--radius-panel)] bg-panel p-6 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-chip hover:text-text"
        >
          <X size={18} />
        </button>
        <div className="flex flex-col items-center gap-4 pt-4">
          {title && <h3 className="text-xl font-bold text-text">{title}</h3>}
          {subtitle && <p className="-mt-3 text-sm text-text-muted">{subtitle}</p>}
          <div ref={wrapperRef} className="rounded-2xl bg-white p-4">
            <QRCodeCanvas value={shareUrl} size={220} fgColor="#0c0c0e" bgColor="#ffffff" level="M" />
          </div>
          <p className="break-all text-center text-xs text-text-muted">{shareUrl}</p>
          <button
            type="button"
            onClick={download}
            className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-white/90"
          >
            <Download size={14} />
            Download PNG
          </button>
        </div>
      </div>
    </div>
  );
}
