"use client";

import { useMemo, useState } from "react";
import { List, MapIcon, Search } from "lucide-react";
import { TeamMemberCard } from "@/components/TeamMemberCard";
import type { TeamMember } from "@/types";
import { cn } from "@/lib/cn";

export type ListView = "list" | "map";

interface Props {
  members: TeamMember[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  view: ListView;
  onViewChange: (view: ListView) => void;
  className?: string;
}

export function TeamList({
  members,
  selectedId,
  onSelect,
  view,
  onViewChange,
  className,
}: Props) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return members;
    return members.filter(
      (m) =>
        m.fullName.toLowerCase().includes(q) ||
        m.jobTitle.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q)
    );
  }, [members, query]);

  return (
    <aside
      className={cn(
        "flex w-full shrink-0 flex-col rounded-[var(--radius-panel)] bg-panel-alt",
        "md:max-w-[260px] md:overflow-hidden lg:max-w-sm xl:max-w-md",
        className
      )}
    >
      <div className="flex shrink-0 flex-col gap-3 p-4 pb-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-text">Team members</h2>
          <div
            className="flex items-center gap-1 rounded-full bg-chip p-1"
            role="group"
            aria-label="Main view"
          >
            <button
              type="button"
              aria-label="Show list"
              aria-pressed={view === "list"}
              onClick={() => onViewChange("list")}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
                view === "list" ? "bg-white text-ink" : "text-text-muted hover:text-text"
              )}
            >
              <List size={14} strokeWidth={2.25} />
            </button>
            <button
              type="button"
              aria-label="Show map"
              aria-pressed={view === "map"}
              onClick={() => onViewChange("map")}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
                view === "map" ? "bg-white text-ink" : "text-text-muted hover:text-text"
              )}
            >
              <MapIcon size={14} strokeWidth={2.25} />
            </button>
          </div>
        </div>
        <label className="relative block">
          <Search
            size={16}
            strokeWidth={2}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-text-dim"
          />
          <input
            type="search"
            placeholder="Search teammates"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-full bg-chip py-2.5 pl-10 pr-4 text-sm text-text placeholder:text-text-dim focus:outline-none focus:ring-2 focus:ring-white/20"
          />
        </label>
      </div>

      <div className={cn("px-3 pb-4", "md:min-h-0 md:flex-1 md:overflow-y-auto")}>
        {filtered.length === 0 ? (
          <p className="px-3 pt-6 text-sm text-text-muted">No teammates match “{query}”.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {filtered.map((m) => (
              <li key={m.id}>
                <TeamMemberCard member={m} selected={m.id === selectedId} onSelect={onSelect} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
