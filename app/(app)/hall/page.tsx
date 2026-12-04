"use client";

import { useMemo, useState } from "react";
import { Users } from "lucide-react";
import { TeamList, type ListView } from "@/components/TeamList";
import { TeamMapPanel } from "@/components/TeamMapPanel";
import type { TileKey } from "@/components/TeamMap";
import { TEAM } from "@/lib/team";
import { cn } from "@/lib/cn";

export default function HallPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [view, setView] = useState<ListView>("map");
  const [mapTile, setMapTile] = useState<TileKey>("street");

  // Memoise so the array reference is stable; otherwise every Hall render
  // (e.g. from the map's own moveend → setMapView) produces a new array,
  // which propagates down to useMemo deps in TeamMap and eventually makes
  // FlyToSelected re-run on every render → infinite loop via moveend.
  const mappable = useMemo(
    () => TEAM.filter((m) => m.location?.visibility === "team"),
    []
  );

  const handleSelect = (id: string) => {
    setSelectedId(id);
    if (view !== "map") setView("map");
  };

  return (
    <>
      {/* The map stays mounted across view toggles — unmounting Leaflet and
          remounting it on each switch crashed react-leaflet's TileLayer with
          "appendChild of undefined" when its pane was still being torn down.
          Toggling to the "list" view now just overlays the empty prompt on
          top, keeping Leaflet's internal state intact. */}
      <section
        className={cn(
          // Use a concrete height on mobile (not min-h) so the Leaflet
          // container inside can rely on `h-full` resolving to pixels.
          "relative flex h-[65vh] min-w-0 flex-col overflow-hidden rounded-[var(--radius-panel)]",
          "md:order-2 md:h-auto md:flex-1"
        )}
      >
        <TeamMapPanel
          members={mappable}
          selectedId={selectedId}
          onSelect={handleSelect}
          onClose={() => setSelectedId(null)}
          tile={mapTile}
          onTileChange={setMapTile}
          className={cn(
            "h-full w-full",
            view !== "map" && "invisible pointer-events-none"
          )}
        />
        {view === "list" && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-[var(--radius-panel)] bg-panel p-10 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-panel-alt">
              <Users size={30} className="text-text-muted" strokeWidth={1.75} />
            </div>
            <h2 className="mt-6 text-xl font-semibold text-text">Browse the team</h2>
            <p className="mt-2 max-w-sm text-sm text-text-muted">
              Switch back to the map to see where everyone is, or pick a teammate from the list.
            </p>
          </div>
        )}
      </section>
      <TeamList
        members={TEAM}
        selectedId={selectedId}
        onSelect={handleSelect}
        view={view}
        onViewChange={setView}
        className="md:order-1"
      />
    </>
  );
}
