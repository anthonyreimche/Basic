// Safelight — founded and principally authored by Anthony Reimche.
// Copyright (C) 2026 Anthony Reimche. Licensed under the GNU GPL v3 with an
// attribution-preservation term (GPL v3 §7b) — see LICENSE. This notice must
// be preserved in derived versions.

// Preferences ▸ Basic. The detail sliders were core's Interface preference
// until Safelight 3.2.0, which carried its value over to this setting.

import type { SafelightAPI, SettingsContribution } from "./safelight";

export const DETAIL_SLIDERS = "detailSliders";
export const DETAIL_LABELS = "detailLabels";

/** How the detail sliders are labelled. "Detail" fits core's 80 px label
 *  column; the full names may wrap there. Any other stored value, such as the
 *  "auto" of unreleased 3.1.2 builds, reads as "short". */
export type DetailLabels = "short" | "full";

export const BASIC_SETTINGS: SettingsContribution = {
  title: "Basic",
  order: 40,
  keywords: ["highlight detail", "shadow detail", "micro-contrast", "sliders", "labels"],
  fields: [
    {
      key: DETAIL_SLIDERS,
      label: "Highlight & shadow detail sliders",
      hint: "Adds a Detail slider under Highlights and under Shadows.",
      type: "boolean",
      default: false,
    },
    {
      key: DETAIL_LABELS,
      label: "Detail slider labels",
      hint: "Applies while the detail sliders are shown.",
      type: "select",
      default: "short",
      options: [
        { value: "short", label: "Detail" },
        { value: "full", label: "Highlight Detail, Shadow Detail (may wrap)" },
      ],
    },
  ],
};

/** Stores a label choice Preferences doesn't offer as "short", which the panel
 *  already reads it as; Preferences draws an unknown value as a blank select. */
export function migrateSettings(host: SafelightAPI): void {
  const stored = host.settings.get<unknown>(DETAIL_LABELS, undefined);
  const field = BASIC_SETTINGS.fields.find((f) => f.key === DETAIL_LABELS);
  if (stored === undefined || field?.type !== "select") return;
  if (!field.options.some((o) => o.value === stored)) host.settings.set(DETAIL_LABELS, field.default);
}
