"use client";

import { ArrowLeft, ExternalLink, MessageCircle, Phone, Star } from "lucide-react";
import { useState } from "react";
import { MemberAvatar } from "@/components/MemberAvatar";
import { SocialTile } from "@/components/SocialTile";
import type { TeamMember } from "@/types";
import { cn } from "@/lib/cn";

interface Props {
  member: TeamMember;
  onBack?: () => void;
  className?: string;
}

export function MainProfile({ member, onBack, className }: Props) {
  const [favorited, setFavorited] = useState(false);

  return (
    <section
      className={cn(
        "flex min-w-0 flex-col rounded-[var(--radius-panel)] bg-panel",
        // Desktop: internal scroll inside a flex-constrained panel
        "md:flex-1 md:overflow-hidden",
        className
      )}
    >
      {/* Top bar: back + favorite */}
      <div className="flex shrink-0 items-center justify-between p-5 pb-0 sm:p-6 sm:pb-0">
        <button
          type="button"
          aria-label="Back"
          onClick={onBack}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-panel-alt text-text transition-colors hover:bg-chip"
        >
          <ArrowLeft size={18} strokeWidth={2} />
        </button>
        <button
          type="button"
          aria-label={favorited ? "Unfavorite" : "Favorite"}
          onClick={() => setFavorited((v) => !v)}
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-full bg-panel-alt transition-colors hover:bg-chip",
            favorited ? "text-tile-butter" : "text-text"
          )}
        >
          <Star size={18} strokeWidth={2} fill={favorited ? "currentColor" : "none"} />
        </button>
      </div>

      {/* Content: scrollable region — MainProfile is now rendered inside the
          ProfileSheet which has a fixed height, so the inner panel always owns
          its own scroll. */}
      <div className={cn("min-h-0 flex-1 overflow-y-auto px-5 pb-8 pt-4 sm:px-10")}>
        {/* Header: avatar + identity + actions */}
        <div className="flex flex-col items-center gap-6 pt-2 lg:flex-row lg:items-center lg:gap-8">
          <div className="shrink-0 overflow-hidden rounded-full bg-white p-1">
            <MemberAvatar
              member={member}
              tile="none"
              className="h-28 w-28 rounded-full bg-white sm:h-32 sm:w-32 lg:h-36 lg:w-36"
            />
          </div>
          <div className="flex min-w-0 flex-1 flex-col items-center gap-5 lg:items-start">
            <div className="text-center lg:text-left">
              <h1 className="text-2xl font-bold leading-tight tracking-tight text-text sm:text-3xl">
                {member.fullName}
              </h1>
              <p className="mt-1 text-base text-text-muted">{member.jobTitle}</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <button
                type="button"
                className="flex items-center gap-2 rounded-[var(--radius-pill)] border border-white/20 px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:bg-white/10 sm:px-6 sm:py-3"
              >
                <MessageCircle size={16} strokeWidth={2} />
                Go to chat
              </button>
              <button
                type="button"
                disabled={!member.phone}
                className="flex items-center gap-2 rounded-[var(--radius-pill)] bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-40 sm:px-6 sm:py-3"
              >
                <Phone size={16} strokeWidth={2} />
                Call
              </button>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="mt-8 max-w-2xl sm:mt-10">
          <h2 className="text-lg font-semibold text-text">About</h2>
          <p className="mt-3 text-sm leading-relaxed text-text-muted">{member.about}</p>
        </div>

        {/* Social networks */}
        {member.socials.length > 0 && (
          <div className="mt-8 max-w-2xl">
            <h2 className="text-lg font-semibold text-text">Social networks</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {member.socials.map((s) => (
                <SocialTile key={s.network} network={s.network} url={s.url} />
              ))}
            </div>
          </div>
        )}

        {/* Links */}
        {member.links.length > 0 && (
          <div className="mt-8 max-w-2xl">
            <h2 className="text-lg font-semibold text-text">Links</h2>
            <ul className="mt-4 divide-y divide-divider">
              {member.links.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-4 transition-colors hover:text-text"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-text">{link.label}</p>
                      <p className="mt-1 truncate text-xs text-text-muted">{stripProtocol(link.url)}</p>
                    </div>
                    <ExternalLink size={16} strokeWidth={2} className="shrink-0 text-text-muted" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

function stripProtocol(url: string): string {
  return url.replace(/^https?:\/\//, "");
}
