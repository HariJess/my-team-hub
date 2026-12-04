"use client";

import { useState } from "react";
import { Eye, EyeOff, Save } from "lucide-react";
import { AvatarCustomizer } from "@/components/AvatarCustomizer";
import { getMember, ME_ID } from "@/lib/team";
import type { TeamMember } from "@/types";
import { cn } from "@/lib/cn";

export default function MyProfilePage() {
  const base = getMember(ME_ID)!;
  const [draft, setDraft] = useState<TeamMember>(base);
  const [saved, setSaved] = useState(false);

  const update = <K extends keyof TeamMember>(key: K, value: TeamMember[K]) => {
    setDraft((d) => ({ ...d, [key]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  const hidden = draft.location?.visibility === "hidden";

  return (
    <section
      className={cn(
        "flex min-w-0 flex-col rounded-[var(--radius-panel)] bg-panel",
        // Extra bottom padding on mobile so the fixed bottom nav bar never
        // sits on top of the Save button or the last form field.
        "px-5 pb-28 pt-6 sm:p-8",
        "md:p-10 md:flex-1 md:overflow-y-auto"
      )}
    >
      <header className="mb-6 sm:mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-text sm:text-3xl">My profile</h1>
        <p className="mt-2 max-w-xl text-sm text-text-muted">
          Edit the information your teammates see on the Hall and on your badge.
        </p>
      </header>

      <form
        onSubmit={handleSave}
        className="grid max-w-5xl gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]"
      >
        {/* Avatar column */}
        <div className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-muted">Avatar</h2>
          <AvatarCustomizer
            style={draft.avatarStyle}
            seed={draft.avatarSeed}
            tile={draft.tile}
            onChange={(patch) =>
              setDraft((d) => ({
                ...d,
                ...(patch.style ? { avatarStyle: patch.style } : {}),
                ...(patch.seed !== undefined ? { avatarSeed: patch.seed } : {}),
                ...(patch.tile ? { tile: patch.tile } : {}),
              }))
            }
          />

          <div className="rounded-[var(--radius-card)] bg-panel-alt p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-text">Location visibility</p>
                <p className="mt-1 text-xs text-text-muted">
                  When hidden, your pin is removed from the team map. You can still see others.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  update(
                    "location",
                    draft.location
                      ? { ...draft.location, visibility: hidden ? "team" : "hidden" }
                      : undefined
                  )
                }
                className={cn(
                  "flex shrink-0 items-center justify-center gap-2 self-start rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:self-auto",
                  hidden
                    ? "bg-chip text-text-muted hover:text-text"
                    : "bg-white text-ink hover:bg-white/90"
                )}
              >
                {hidden ? <EyeOff size={14} /> : <Eye size={14} />}
                {hidden ? "Hidden" : "Visible"}
              </button>
            </div>
            {draft.location && (
              <p className="mt-3 break-words text-xs text-text-dim">
                Current: {draft.location.label} ({draft.location.latitude.toFixed(3)},{" "}
                {draft.location.longitude.toFixed(3)})
              </p>
            )}
          </div>
        </div>

        {/* Fields column */}
        <div className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-muted">Identity</h2>
          <div className="rounded-[var(--radius-card)] bg-panel-alt p-4 sm:p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name">
                <input
                  type="text"
                  value={draft.fullName}
                  onChange={(e) => update("fullName", e.target.value)}
                  required
                  className="input"
                />
              </Field>
              <Field label="Job title">
                <input
                  type="text"
                  value={draft.jobTitle}
                  onChange={(e) => update("jobTitle", e.target.value)}
                  required
                  className="input"
                />
              </Field>
              <Field label="Department">
                <input
                  type="text"
                  value={draft.department}
                  onChange={(e) => update("department", e.target.value)}
                  className="input"
                />
              </Field>
              <Field label="Company">
                <input
                  type="text"
                  value={draft.company ?? ""}
                  onChange={(e) => update("company", e.target.value)}
                  className="input"
                />
              </Field>
              <Field label="Email" className="sm:col-span-2">
                <input
                  type="email"
                  value={draft.email ?? ""}
                  onChange={(e) => update("email", e.target.value)}
                  className="input"
                />
              </Field>
              <Field label="Phone" className="sm:col-span-2">
                <input
                  type="tel"
                  value={draft.phone ?? ""}
                  onChange={(e) => update("phone", e.target.value)}
                  className="input"
                />
              </Field>
              <Field label="About" className="sm:col-span-2">
                <textarea
                  value={draft.about}
                  onChange={(e) => update("about", e.target.value)}
                  rows={4}
                  className="input resize-none"
                />
              </Field>
            </div>
          </div>

          {/* Save action — full-width on mobile for easier reach, inline on sm+ */}
          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
            {saved && (
              <span className="order-2 text-center text-xs text-text-muted sm:order-1 sm:text-left" role="status">
                Changes saved locally
              </span>
            )}
            <button
              type="submit"
              className="order-1 flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white/90 sm:order-2"
            >
              <Save size={16} />
              Save profile
            </button>
          </div>
        </div>
      </form>

      <style jsx>{`
        .input {
          display: block;
          width: 100%;
          border-radius: 10px;
          background: var(--color-chip);
          color: var(--color-text);
          font-size: 14px;
          padding: 10px 12px;
          outline: none;
          border: 1px solid transparent;
          transition: border-color 0.15s;
        }
        .input::placeholder {
          color: var(--color-text-dim);
        }
        .input:focus {
          border-color: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-xs font-medium text-text-muted">{label}</span>
      {children}
    </label>
  );
}
