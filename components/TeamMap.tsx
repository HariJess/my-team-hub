"use client";

import { useEffect, useMemo, useRef } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import type { TeamMember } from "@/types";
import { renderAvatarSvg, TILE_HEX } from "@/lib/avatar";
import { SOCIAL_MAP } from "@/components/SocialTile";

export type TileKey = "street" | "satellite" | "terrain";

const TILE_LAYERS: Record<TileKey, { label: string; url: string; attribution: string; maxZoom: number }> = {
  street: {
    label: "Street",
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19,
  },
  satellite: {
    label: "Satellite",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution:
      "Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community",
    maxZoom: 19,
  },
  terrain: {
    label: "Terrain",
    url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
    attribution:
      'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, SRTM | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)',
    maxZoom: 17,
  },
};

const SELECTED_ZOOM = 14;

interface Props {
  members: TeamMember[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onClose: () => void;
  tile: TileKey;
  onTileChange: (tile: TileKey) => void;
}

const PIN_PATH =
  "M28 2 C14 2 2 14 2 28 C2 46 28 70 28 70 C28 70 54 46 54 28 C54 14 42 2 28 2 Z";

function buildPinIcon(member: TeamMember, selected: boolean): L.DivIcon {
  const avatarSvg = renderAvatarSvg(member.avatarStyle, member.avatarSeed);
  const tile = TILE_HEX[member.tile];
  const html = `
    <div class="team-pin${selected ? " team-pin--selected" : ""}">
      <svg class="team-pin__shape" viewBox="0 0 56 72" xmlns="http://www.w3.org/2000/svg">
        <path d="${PIN_PATH}" fill="#ffffff" />
        <circle cx="28" cy="28" r="23" fill="${tile}" />
        <foreignObject x="5" y="5" width="46" height="46">
          <div xmlns="http://www.w3.org/1999/xhtml" style="width:100%;height:100%;overflow:hidden;border-radius:50%;">${avatarSvg}</div>
        </foreignObject>
        <circle cx="52" cy="30" r="8" fill="#ffffff" />
        <circle cx="52" cy="30" r="5.5" fill="#22c55e" />
      </svg>
    </div>`;
  return L.divIcon({
    html,
    className: "team-pin-wrapper",
    iconSize: [56, 72],
    iconAnchor: [28, 70],
    popupAnchor: [0, -66],
  });
}

function FitToMembers({ members }: { members: TeamMember[] }) {
  const map = useMap();
  useEffect(() => {
    if (members.length === 0) return;
    const bounds = L.latLngBounds(
      members
        .filter((m) => m.location)
        .map((m) => [m.location!.latitude, m.location!.longitude] as [number, number])
    );
    if (bounds.isValid()) map.fitBounds(bounds, { padding: [48, 48], maxZoom: 11 });
    // Run once on first mount only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}

function FlyToSelected({ member }: { member: TeamMember | null }) {
  const map = useMap();
  // Dep on the id, not the whole object: parent re-renders (triggered by
  // our own moveend → onViewChange → setState) keep producing fresh member
  // object references for the same id. Without this, flyTo re-runs on every
  // render → fires moveend → infinite loop.
  const id = member?.id ?? null;
  const lat = member?.location?.latitude;
  const lng = member?.location?.longitude;
  useEffect(() => {
    if (lat === undefined || lng === undefined) return;
    map.flyTo([lat, lng], Math.max(map.getZoom(), SELECTED_ZOOM), { duration: 0.8 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, map]);
  return null;
}

interface PopupCardProps {
  member: TeamMember;
  onClose: () => void;
}

function MemberPopupCard({ member, onClose }: PopupCardProps) {
  const svg = useMemo(
    () => renderAvatarSvg(member.avatarStyle, member.avatarSeed),
    [member.avatarStyle, member.avatarSeed]
  );
  const tileHex = TILE_HEX[member.tile];
  return (
    <div className="relative flex w-full flex-col items-center gap-2 px-4 pb-5 pt-6">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
      >
        <X size={16} strokeWidth={2.25} />
      </button>
      <div className="relative">
        <div
          className="h-16 w-16 overflow-hidden rounded-full border-2 border-white/80"
          style={{ backgroundColor: tileHex }}
        >
          <div className="h-full w-full" dangerouslySetInnerHTML={{ __html: svg }} />
        </div>
        <span
          aria-hidden
          className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-[#1c1c1f] bg-emerald-500"
        />
      </div>
      <h3 className="mt-1 text-center text-base font-bold leading-tight text-white">
        {member.fullName}
      </h3>
      <p className="-mt-0.5 text-center text-xs text-white/50">{member.jobTitle}</p>
      {member.socials.length > 0 && (
        <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
          {member.socials.map((s) => {
            const { Icon, color, label } = SOCIAL_MAP[s.network];
            return (
              <a
                key={s.network}
                href={s.url}
                target={s.network === "email" ? "_self" : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20",
                  color
                )}
              >
                <Icon size={14} />
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface MemberMarkerProps {
  member: TeamMember;
  selected: boolean;
  onSelect: (id: string) => void;
  onClose: () => void;
}

function MemberMarker({ member, selected, onSelect, onClose }: MemberMarkerProps) {
  const markerRef = useRef<L.Marker>(null);
  const icon = useMemo(() => buildPinIcon(member, selected), [member, selected]);

  useEffect(() => {
    const marker = markerRef.current;
    if (!marker) return;
    if (selected) {
      const id = window.setTimeout(() => marker.openPopup(), 50);
      return () => window.clearTimeout(id);
    } else {
      marker.closePopup();
    }
  }, [selected]);

  return (
    <Marker
      ref={markerRef}
      position={[member.location!.latitude, member.location!.longitude]}
      icon={icon}
      // Hover lifts the marker above its neighbours so overlapping teammates
      // can be targeted one at a time. Leaflet stamps z-index inline based on
      // latitude; setZIndexOffset tops it up without fighting that logic.
      eventHandlers={{
        click: () => onSelect(member.id),
        mouseover: (e) => (e.target as L.Marker).setZIndexOffset(1000),
        mouseout: (e) => (e.target as L.Marker).setZIndexOffset(0),
      }}
    >
      <Popup closeButton={false} autoClose={false} closeOnClick={false} minWidth={220} maxWidth={260}>
        <MemberPopupCard member={member} onClose={onClose} />
      </Popup>
    </Marker>
  );
}

export function TeamMap({
  members,
  selectedId,
  onSelect,
  onClose,
  tile,
  onTileChange,
}: Props) {
  const withLocation = useMemo(() => members.filter((m) => m.location), [members]);
  const layer = TILE_LAYERS[tile];
  const selectedMember = useMemo(
    () => withLocation.find((m) => m.id === selectedId) ?? null,
    [withLocation, selectedId]
  );

  // Initial centre is France. MapContainer is uncontrolled for center/zoom,
  // so once the user pans/zooms the map keeps its own state across re-renders.
  const initialCenter: [number, number] = [46.6, 2.5];
  const initialZoom = 6;

  if (withLocation.length === 0) {
    return (
      <div className="flex h-full items-center justify-center p-6 text-center text-sm text-text-muted">
        No teammate has shared a location yet.
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <MapContainer
        className="h-full w-full"
        center={initialCenter}
        zoom={initialZoom}
        scrollWheelZoom
        attributionControl={false}
        closePopupOnClick={false}
      >
        <TileLayer url={layer.url} maxZoom={layer.maxZoom} />
        <FitToMembers members={withLocation} />
        <FlyToSelected member={selectedMember} />
        {withLocation.map((m) => (
          <MemberMarker
            key={m.id}
            member={m}
            selected={m.id === selectedId}
            onSelect={onSelect}
            onClose={onClose}
          />
        ))}
      </MapContainer>

      <div
        className="absolute right-3 top-3 z-[500] flex gap-1 rounded-full bg-black/70 p-1 backdrop-blur-md ring-1 ring-white/15"
        role="group"
        aria-label="Map style"
      >
        {(Object.keys(TILE_LAYERS) as TileKey[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => onTileChange(k)}
            aria-pressed={tile === k}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
              tile === k ? "bg-white text-ink" : "text-white/80 hover:text-white"
            )}
          >
            {TILE_LAYERS[k].label}
          </button>
        ))}
      </div>

      <div
        className="absolute bottom-1 right-1 z-[500] rounded bg-white/85 px-1.5 py-0.5 text-[10px] leading-tight text-black/70"
        dangerouslySetInnerHTML={{ __html: layer.attribution }}
      />
    </div>
  );
}
