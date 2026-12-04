"use client";

import { MemberAvatar } from "@/components/MemberAvatar";
import type { TeamMember } from "@/types";
import { cn } from "@/lib/cn";

interface Props {
  member: TeamMember;
  selected: boolean;
  onSelect: (id: string) => void;
}

export function TeamMemberCard({ member, selected, onSelect }: Props) {
  return (
    <button
      type="button"
      onClick={() => onSelect(member.id)}
      aria-pressed={selected}
      className={cn(
        "group flex w-full items-stretch overflow-hidden rounded-[var(--radius-card)] text-left transition-colors",
        selected ? "bg-card-active" : "bg-card hover:bg-chip"
      )}
    >
      <MemberAvatar
        member={member}
        tile={member.tile}
        className="aspect-square h-24 w-24 shrink-0"
      />
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 px-5 py-3">
        <p className="text-lg font-bold leading-tight text-text">
          {member.fullName.split(" ")[0]}
          <br />
          {member.fullName.split(" ").slice(1).join(" ")}
        </p>
        <p className="truncate text-xs text-text-muted">{member.jobTitle}</p>
      </div>
    </button>
  );
}
