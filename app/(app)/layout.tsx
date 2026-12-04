import { Sidebar } from "@/components/Sidebar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={[
        // Mobile: full-page scroll, sidebar is fixed at the bottom (see Sidebar.tsx)
        "flex min-h-dvh w-full flex-col gap-3 bg-ink p-3 pb-24",
        // Desktop: constrained to viewport, sidebar is inline on the left
        "md:h-dvh md:flex-row md:gap-4 md:overflow-hidden md:p-4 md:pb-4",
        // Ultra-wide: cap the content area so it does not stretch indefinitely
        "xl:mx-auto xl:max-w-[1600px]",
      ].join(" ")}
    >
      <Sidebar />
      <main
        className={[
          "flex min-h-0 min-w-0 flex-1 flex-col gap-3",
          "md:flex-row md:gap-4 md:overflow-hidden",
        ].join(" ")}
      >
        {children}
      </main>
    </div>
  );
}
