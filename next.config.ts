import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // react-leaflet 5 does not survive React 19 StrictMode's double-invoked
  // mount cycle in dev: Leaflet's pane is torn down during the simulated
  // unmount, and the re-mount crashes with
  // "Cannot read properties of undefined (reading 'appendChild')".
  // StrictMode is a dev-only aid — production renders the tree once and
  // is unaffected. Keeping it off until react-leaflet ships a fix.
  reactStrictMode: false,
  // cacheComponents (and its dependent partialPrefetching) is a Next.js 16
  // experimental that re-runs effects on cached components via
  // reconnectPassiveEffects. Leaflet's MapContainer crashes when its
  // cleanup runs and Leaflet tries to re-attach the TileLayer to an
  // already-removed pane. Both off until the ecosystem catches up.
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
