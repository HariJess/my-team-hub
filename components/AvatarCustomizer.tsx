"use client";

import { Shuffle } from "lucide-react";
import { MemberAvatar } from "@/components/MemberAvatar";
import { AVATAR_STYLES, TILE_BG_CLASS, TILE_COLORS } from "@/lib/avatar";
import type { TeamMember, TileColor } from "@/types";
import { cn } from "@/lib/cn";

interface Props {
  style: TeamMember["avatarStyle"];
  seed: string;
  tile: TileColor;
  onChange: (next: { style?: TeamMember["avatarStyle"]; seed?: string; tile?: TileColor }) => void;
}

const STYLE_LABEL: Record<TeamMember["avatarStyle"], string> = {
  notionists: "Notionists",
  personas: "Personas",
  "big-smile": "Big smile",
};

export function AvatarCustomizer({ style, seed, tile, onChange }: Props) {
  const randomize = () => {
    const r = Math.random().toString(36).slice(2, 10);
    onChange({ seed: r });
  };

  return (
    <div className="flex flex-col gap-5 rounded-[var(--radius-card)] bg-panel-alt p-4 sm:p-5">
      {/* Avatar + seed — stacks on narrow screens, side-by-side on sm+ */}
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-5">
        <MemberAvatar
          member={{ avatarStyle: style, avatarSeed: seed }}
          tile={tile}
          className="h-24 w-24 shrink-0 rounded-2xl"
        />
        <label className="block w-full min-w-0 sm:flex-1">
          <span className="mb-1.5 block text-xs font-medium text-text-muted">Seed</span>
          <div className="flex gap-2">
            <input
              type="text"
              value={seed}
              onChange={(e) => onChange({ seed: e.target.value })}
              className="min-w-0 flex-1 rounded-lg bg-chip px-3 py-2 text-sm text-text placeholder:text-text-dim focus:outline-none focus:ring-2 focus:ring-white/20"
              placeholder="Any text (your name works)"
            />
            <button
              type="button"
              onClick={randomize}
              aria-label="Randomize"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-chip text-text transition-colors hover:bg-chip-hover"
            >
              <Shuffle size={16} />
            </button>
          </div>
        </label>
      </div>

      <div>
        <p className="mb-2 text-xs font-medium text-text-muted">Style</p>
        <div className="flex flex-wrap gap-2">
          {AVATAR_STYLES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onChange({ style: s })}
              aria-pressed={style === s}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                style === s ? "bg-white text-ink" : "bg-chip text-text-muted hover:text-text"
              )}
            >
              {STYLE_LABEL[s]}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-medium text-text-muted">Tile color</p>
        <div className="flex flex-wrap gap-2">
          {TILE_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => onChange({ tile: c })}
              aria-label={`Tile color ${c}`}
              aria-pressed={tile === c}
              className={cn(
                "h-8 w-8 rounded-full border-2 transition-transform",
                TILE_BG_CLASS[c],
                tile === c ? "border-white scale-110" : "border-transparent"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
