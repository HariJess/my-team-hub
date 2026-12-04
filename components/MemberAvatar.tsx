import { renderAvatarSvg, TILE_BG_CLASS } from "@/lib/avatar";
import type { TeamMember, TileColor } from "@/types";
import { cn } from "@/lib/cn";

interface Props {
  member: Pick<TeamMember, "avatarStyle" | "avatarSeed">;
  tile?: TileColor | "none";
  className?: string;
  svgClassName?: string;
}

/**
 * Renders a DiceBear avatar as inline SVG inside a colored tile (or transparent).
 * Server component — the SVG is generated at render time, no client JS required.
 */
export function MemberAvatar({ member, tile = "cream", className, svgClassName }: Props) {
  const svg = renderAvatarSvg(member.avatarStyle, member.avatarSeed);
  const bg = tile === "none" ? "" : TILE_BG_CLASS[tile];
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden",
        bg,
        className
      )}
      aria-hidden
    >
      <div
        className={cn("h-full w-full", svgClassName)}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </div>
  );
}
