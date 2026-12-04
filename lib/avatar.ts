import { createAvatar } from "@dicebear/core";
import { notionists, personas, bigSmile } from "@dicebear/collection";
import type { TeamMember, TileColor } from "@/types";

type StyleKey = TeamMember["avatarStyle"];

const styles: Record<StyleKey, Parameters<typeof createAvatar>[0]> = {
  notionists,
  personas,
  "big-smile": bigSmile,
};

export const AVATAR_STYLES: StyleKey[] = ["notionists", "personas", "big-smile"];

/**
 * Render a DiceBear avatar as an inline SVG string.
 * Everything runs locally — no external network call, no third-party service.
 */
export function renderAvatarSvg(style: StyleKey, seed: string): string {
  return createAvatar(styles[style], { seed, radius: 0 }).toString();
}

export const TILE_BG_CLASS: Record<TileColor, string> = {
  cream: "bg-tile-cream",
  stone: "bg-tile-stone",
  butter: "bg-tile-butter",
  lilac: "bg-tile-lilac",
  mint: "bg-tile-mint",
  sky: "bg-tile-sky",
  peach: "bg-tile-peach",
  rose: "bg-tile-rose",
};

/** Raw hex values — needed outside Tailwind, e.g. injected into Leaflet DivIcons. */
export const TILE_HEX: Record<TileColor, string> = {
  cream: "#f0e5d7",
  stone: "#dedcda",
  butter: "#f7da63",
  lilac: "#d5c8f5",
  mint: "#b2f0af",
  sky: "#b5dcf6",
  peach: "#f7c9b5",
  rose: "#f6b8c7",
};

export const TILE_COLORS: TileColor[] = [
  "cream",
  "stone",
  "butter",
  "lilac",
  "mint",
  "sky",
  "peach",
  "rose",
];
