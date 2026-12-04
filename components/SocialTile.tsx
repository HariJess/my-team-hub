import { FaFacebook, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import type { SocialNetwork } from "@/types";
import { cn } from "@/lib/cn";

export const SOCIAL_MAP: Record<
  SocialNetwork,
  { Icon: React.ComponentType<{ size?: number }>; color: string; label: string }
> = {
  twitter: { Icon: FaXTwitter, color: "text-white", label: "X" },
  facebook: { Icon: FaFacebook, color: "text-[#1877f2]", label: "Facebook" },
  email: { Icon: FaEnvelope, color: "text-white/85", label: "Email" },
  whatsapp: { Icon: FaWhatsapp, color: "text-[#25d366]", label: "WhatsApp" },
  linkedin: { Icon: FaLinkedin, color: "text-[#0a66c2]", label: "LinkedIn" },
};

interface Props {
  network: SocialNetwork;
  url: string;
}

export function SocialTile({ network, url }: Props) {
  const { Icon, color, label } = SOCIAL_MAP[network];
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(
        "flex h-14 w-14 items-center justify-center rounded-2xl bg-chip transition-colors hover:bg-chip-hover",
        color
      )}
    >
      <Icon size={22} />
    </a>
  );
}
