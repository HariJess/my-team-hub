# Team Map

Internal team-visualization platform. Members maintain a profile, generate a local avatar, declare a work location, and appear on a shared map alongside their colleagues.

## Pages

- **`/hall`** — profile panel + team-member list with a list ⇄ map toggle (Leaflet / OpenStreetMap).
- **`/my-badge`** — digital business card with a scannable QR that links to the member's profile page.
- **`/my-profile`** — editable identity, avatar customizer (style, seed, tile color), and location-visibility toggle.

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript 5 · Tailwind CSS v4 · DiceBear (`notionists`) · Leaflet + OpenStreetMap · `qrcode.react` · `lucide-react` + `react-icons`.

Zero paid services. Avatars are generated locally; map tiles come from OpenStreetMap under their Tile Usage Policy.

## Run locally

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>. The root redirects to `/hall`.

## Status

The three pages are implemented against a mock team defined in `lib/team.ts`. Authentication, persistence, and the backend are still open — swap `lib/team.ts` for a real data source when it lands.
# my-team-hub
