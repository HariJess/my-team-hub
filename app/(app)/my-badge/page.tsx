"use client";

import { useEffect, useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Check, Copy, Download, Mail, Phone } from "lucide-react";
import { MemberAvatar } from "@/components/MemberAvatar";
import { getMember, ME_ID } from "@/lib/team";

export default function MyBadgePage() {
  const me = getMember(ME_ID)!;
  const [copied, setCopied] = useState(false);
  const qrWrapperRef = useRef<HTMLDivElement>(null);

  const placeholderUrl = `https://teammap.local/people/${me.id}`;
  const [shareUrl, setShareUrl] = useState(placeholderUrl);

  useEffect(() => {
    setShareUrl(`${window.location.origin}/people/${me.id}`);
  }, [me.id]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable — ignore silently */
    }
  };

  const downloadQr = () => {
    const canvas = qrWrapperRef.current?.querySelector("canvas");
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `${me.id}-qr.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <section className="flex min-w-0 flex-col rounded-[var(--radius-panel)] bg-panel p-6 sm:p-10 md:flex-1 md:overflow-y-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-text">My badge</h1>
        <p className="mt-2 max-w-xl text-sm text-text-muted">
          Your digital business card. Share the link or let a teammate scan the QR to open your profile.
        </p>
      </header>

      <div className="flex max-w-3xl flex-col gap-8 lg:flex-row lg:items-stretch">
        {/* Card */}
        <article className="flex flex-1 flex-col overflow-hidden rounded-[var(--radius-panel)] bg-panel-alt">
          <div className="flex items-center gap-6 p-8">
            <div className="shrink-0 overflow-hidden rounded-full bg-white p-1">
              <MemberAvatar
                member={me}
                tile="none"
                className="h-24 w-24 rounded-full bg-white"
              />
            </div>
            <div className="min-w-0">
              <h2 className="text-2xl font-bold leading-tight text-text">{me.fullName}</h2>
              <p className="mt-1 text-sm text-text-muted">{me.jobTitle}</p>
              {me.company && (
                <p className="mt-0.5 text-xs text-text-dim">{me.company}</p>
              )}
            </div>
          </div>
          <dl className="space-y-1 border-t border-divider px-8 py-6 text-sm">
            {me.email && (
              <div className="flex items-center gap-3 py-2">
                <Mail size={16} className="text-text-muted" />
                <dt className="sr-only">Email</dt>
                <dd className="text-text">{me.email}</dd>
              </div>
            )}
            {me.phone && (
              <div className="flex items-center gap-3 py-2">
                <Phone size={16} className="text-text-muted" />
                <dt className="sr-only">Phone</dt>
                <dd className="text-text">{me.phone}</dd>
              </div>
            )}
          </dl>
        </article>

        {/* QR */}
        <article className="flex flex-1 flex-col items-center gap-6 rounded-[var(--radius-panel)] bg-panel-alt p-8">
          <div
            ref={qrWrapperRef}
            className="rounded-2xl bg-white p-4"
          >
            <QRCodeCanvas
              value={shareUrl}
              size={200}
              bgColor="#ffffff"
              fgColor="#0c0c0e"
              level="M"
              includeMargin={false}
            />
          </div>
          <p className="break-all text-center text-xs text-text-muted">{shareUrl}</p>
          <div className="flex w-full flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={copyLink}
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 py-3 text-sm font-semibold text-text transition-colors hover:bg-white/10"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Link copied" : "Copy link"}
            </button>
            <button
              type="button"
              onClick={downloadQr}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-semibold text-ink transition-colors hover:bg-white/90"
            >
              <Download size={16} />
              Download QR
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
