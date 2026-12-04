"use client";

import dynamic from "next/dynamic";
import type { TeamMember } from "@/types";
import type { TileKey } from "@/components/TeamMap";
import { cn } from "@/lib/cn";

const TeamMap = dynamic(() => import("@/components/TeamMap").then((m) => m.TeamMap), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-sm text-text-muted">
      Loading map…
    </div>
  ),
});

interface Props {
  members: TeamMember[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onClose: () => void;
  tile: TileKey;
  onTileChange: (tile: TileKey) => void;
  className?: string;
}

export function TeamMapPanel({
  members,
  selectedId,
  onSelect,
  onClose,
  tile,
  onTileChange,
  className,
}: Props) {
  return (
    <section
      className={cn(
        "flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-panel)] bg-panel",
        "h-[60vh] md:h-auto md:flex-1",
        className
      )}
    >
      <TeamMap
        members={members}
        selectedId={selectedId}
        onSelect={onSelect}
        onClose={onClose}
        tile={tile}
        onTileChange={onTileChange}
      />
    </section>
  );
}
