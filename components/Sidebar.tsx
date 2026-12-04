"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, IdCard, LogOut, QrCode, Settings, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { QrModal } from "@/components/QrModal";
import { getMember, ME_ID } from "@/lib/team";

const NAV = [
  { href: "/hall", label: "Hall", icon: Home },
  { href: "/my-badge", label: "My Badge", icon: IdCard },
] as const;

export function Sidebar() {
  const pathname = usePathname();
  const me = getMember(ME_ID)!;

  const [qrOpen, setQrOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [shareUrl, setShareUrl] = useState(`https://teammap.local/people/${me.id}`);
  const settingsRef = useRef<HTMLDivElement>(null);
  const settingsMobileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setShareUrl(`${window.location.origin}/people/${me.id}`);
    }
  }, [me.id]);

  useEffect(() => {
    if (!settingsOpen) return;
    const onDocClick = (e: MouseEvent) => {
      const t = e.target as Node;
      const insideDesktop = settingsRef.current?.contains(t);
      const insideMobile = settingsMobileRef.current?.contains(t);
      if (!insideDesktop && !insideMobile) setSettingsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSettingsOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [settingsOpen]);

  useEffect(() => {
    setSettingsOpen(false);
  }, [pathname]);

  const isActive = (href: string) => pathname.startsWith(href);
  const iconClass = (active: boolean) =>
    cn(
      "flex h-11 w-11 items-center justify-center rounded-xl transition-colors",
      active ? "bg-chip text-text" : "text-text-muted hover:bg-chip hover:text-text"
    );

  // Dropdown menu — shared between mobile and desktop renderings.
  const dropdown = (
    <div
      role="menu"
      className={cn(
        "min-w-[200px] rounded-2xl bg-chip-hover p-1.5 ring-1 ring-white/15",
        "shadow-[0_18px_40px_-12px_rgba(0,0,0,0.9)]"
      )}
    >
      <Link
        href="/my-profile"
        onClick={() => setSettingsOpen(false)}
        role="menuitem"
        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-text transition-colors hover:bg-chip"
      >
        <User size={16} />
        My Profile
      </Link>
      <button
        type="button"
        onClick={() => setSettingsOpen(false)}
        role="menuitem"
        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-text transition-colors hover:bg-chip"
      >
        <LogOut size={16} />
        Log out
      </button>
    </div>
  );

  return (
    <>
      {/* MOBILE — bottom bar: Hall · Badge · LOGO · Settings · QR
          Settings opens a dropdown (Profile + Logout) above the bar. */}
      <aside className="fixed inset-x-3 bottom-3 z-40 flex h-16 items-center justify-around rounded-[var(--radius-panel)] bg-panel-alt px-3 md:hidden">
        <Link
          href="/hall"
          aria-label="Hall"
          aria-current={isActive("/hall") ? "page" : undefined}
          className={iconClass(isActive("/hall"))}
        >
          <Home size={20} strokeWidth={1.75} />
        </Link>
        <Link
          href="/my-badge"
          aria-label="My Badge"
          aria-current={isActive("/my-badge") ? "page" : undefined}
          className={iconClass(isActive("/my-badge"))}
        >
          <IdCard size={20} strokeWidth={1.75} />
        </Link>
        <Link
          href="/hall"
          aria-label="Team Map home"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-ink"
        >
          <span className="text-xs font-bold tracking-tight">TM</span>
        </Link>
        <div ref={settingsMobileRef} className="relative">
          <button
            type="button"
            onClick={() => setSettingsOpen((v) => !v)}
            aria-label="Settings"
            aria-expanded={settingsOpen}
            aria-haspopup="menu"
            className={cn(
              iconClass(false),
              settingsOpen && "bg-chip text-text"
            )}
          >
            <Settings size={20} strokeWidth={1.75} />
          </button>
          {settingsOpen && (
            <div className="absolute bottom-full right-0 z-50 mb-2">{dropdown}</div>
          )}
        </div>
        <button
          type="button"
          onClick={() => setQrOpen(true)}
          aria-label="Show my QR code"
          className={iconClass(false)}
        >
          <QrCode size={20} strokeWidth={1.75} />
        </button>
      </aside>

      {/* DESKTOP — vertical sidebar */}
      <aside className="hidden shrink-0 md:flex md:w-20 md:flex-col md:items-center md:justify-between md:rounded-[var(--radius-panel)] md:bg-panel-alt md:py-6">
        <div className="flex flex-col items-center gap-3">
          <Link
            href="/hall"
            aria-label="Team Map home"
            className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink"
          >
            <span className="text-xs font-bold tracking-tight">TM</span>
          </Link>
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-label={label}
              aria-current={isActive(href) ? "page" : undefined}
              className={iconClass(isActive(href))}
            >
              <Icon size={20} strokeWidth={1.75} />
            </Link>
          ))}
        </div>
        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => setQrOpen(true)}
            aria-label="Show my QR code"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-tile-stone"
          >
            <QrCode size={18} strokeWidth={2} />
          </button>
          <div ref={settingsRef} className="relative">
            <button
              type="button"
              onClick={() => setSettingsOpen((v) => !v)}
              aria-label="Settings"
              aria-expanded={settingsOpen}
              aria-haspopup="menu"
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-xl transition-colors",
                settingsOpen
                  ? "bg-chip text-text"
                  : "text-text-muted hover:bg-chip hover:text-text"
              )}
            >
              <Settings size={20} strokeWidth={1.75} />
            </button>
            {settingsOpen && (
              <div className="absolute bottom-0 left-full z-50 ml-3">{dropdown}</div>
            )}
          </div>
        </div>
      </aside>

      <QrModal
        open={qrOpen}
        onClose={() => setQrOpen(false)}
        shareUrl={shareUrl}
        title={me.fullName}
        subtitle={me.jobTitle}
        filename={`${me.id}-qr.png`}
      />
    </>
  );
}
