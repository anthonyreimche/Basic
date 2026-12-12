// Safelight — founded and principally authored by Anthony Reimche.
// Copyright (C) 2026 Anthony Reimche. Licensed under the GNU GPL v3 with an
// attribution-preservation term (GPL v3 §7b) — see LICENSE. This notice must
// be preserved in derived versions.

// The Develop "Basic" panel: Auto Tone and the tone and presence sliders; and
// its per-mask instance, the same tone controls as relative strengths. The
// per-band detail sliders are opt-in (Preferences ▸ Basic) to keep the panel
// compact: Highlights and Shadows keep micro-contrast on their own, and these
// only expose manual control over it. Auto acts on the whole photo, so the
// mask instance has none, and it waits for the first rendered frame.

import { React, api } from "./rt";
import type { DevelopParams, MaskPanelContribution, MaskTone } from "./safelight";
import { DETAIL_LABELS, DETAIL_SLIDERS, type DetailLabels } from "./settings";

// The ranges match core's histogram, whose draggable zones move Exposure,
// Highlights, Shadows, Whites and Blacks too.
// Core's Slider gives its label a fixed 80 px column, which "Highlights" fills
// at Larger text, so a longer label wraps and breaks the row rhythm.
const SLIDERS: {
  key: keyof DevelopParams;
  /** The slider's full name, also its Undo history step. */
  label: string;
  /** Slider-icon contribution id; `core.<key>` unless set. The detail
   *  sliders borrow their band's icon so they read as a sub-control. */
  icon?: string;
  /** The label that fits the column (Preferences ▸ Basic). */
  short?: string;
  detail?: true;
}[] = [
  { key: "exposure", label: "Exposure" },
  { key: "contrast", label: "Contrast" },
  { key: "highlights", label: "Highlights" },
  { key: "highlightDetail", label: "Highlight Detail", icon: "core.highlights", short: "Detail", detail: true },
  { key: "shadows", label: "Shadows" },
  { key: "shadowDetail", label: "Shadow Detail", icon: "core.shadows", short: "Detail", detail: true },
  { key: "whites", label: "Whites" },
  { key: "blacks", label: "Blacks" },
  { key: "texture", label: "Texture" },
  { key: "clarity", label: "Clarity" },
  { key: "dehaze", label: "Dehaze" },
  { key: "vibrance", label: "Vibrance" },
  { key: "saturation", label: "Saturation" },
];

export const BASIC_KEYS: (keyof DevelopParams)[] = SLIDERS.map((s) => s.key);

// Core's Slider prints its value raw, so a value off the step (Auto Tone's
// hundredths, a pasted mask) is rounded here as core's snap rounds a drag. It
// does not clamp, so the slider can still show a value as out of range.
const snapToStep = (v: number, step: number): number => {
  const decimals = (String(step).split(".")[1] ?? "").length;
  return Number((Math.round(v / step) * step).toFixed(decimals));
};

function useSetting<T>(key: string, fallback: T): T {
  const read = () => api.settings.get(key, fallback);
  const [value, setValue] = React.useState(read);
  React.useEffect(() => api.settings.onChange(() => setValue(read())), []);
  return value;
}

export function BasicPanel() {
  const { Panel, Slider, AutoButton } = api.components;
  const { Stack } = api.ui;
  const useDevelopStore = api.stores.useDevelopStore;
  const params = useDevelopStore((s) => s.params);
  const setParam = useDevelopStore((s) => s.setParam);
  const commitEdit = useDevelopStore((s) => s.commitEdit);
  const hasHistogram = useDevelopStore((s) => s.histogram != null);
  const showDetail = useSetting(DETAIL_SLIDERS, false);
  const fullLabels = useSetting<DetailLabels>(DETAIL_LABELS, "short") === "full";
  const t = api.i18n.useT();

  return (
    <Panel id="Basic" title={t("Basic")}>
      <AutoButton onClick={() => void api.develop.autoAdjust.tone()} disabled={!hasHistogram} title={t("Auto tone")} />
      <Stack gap={2}>
        {SLIDERS.filter((s) => showDetail || !s.detail).map((s) => {
          const exposure = s.key === "exposure";
          const step = exposure ? 0.1 : 1;
          const label = fullLabels ? s.label : (s.short ?? s.label);
          const short = label !== s.label;
          const slider = (
            <Slider
              key={s.key}
              icon={s.icon ?? `core.${s.key}`}
              label={t(label)}
              value={snapToStep(params[s.key], step)}
              min={exposure ? -5 : -100}
              max={exposure ? 5 : 100}
              step={step}
              // Typing Exposure past ±5 stops reaches what the track can't.
              allowOverRange={exposure || undefined}
              onChange={(v) => setParam(s.key, v)}
              // Undo's step names are stored with the edit, so they stay English.
              onCommit={() => void commitEdit(s.label)}
            />
          );
          // Core's Slider names its range and value fields after the label
          // (its ariaLabel applies only to an empty label), so two "Detail"
          // rows share one accessible name; the group carries the full one.
          // The tooltip shows over the label and value; the track keeps
          // core's drag hint.
          return short ? (
            <div key={s.key} role="group" aria-label={t(s.label)} title={t(s.label)}>
              {slider}
            </div>
          ) : (
            slider
          );
        })}
      </Stack>
    </Panel>
  );
}

// The same tone controls, in the global panel's order, as relative strengths on
// the masks' local scale (all -100 to 100, unlike global Exposure's stops),
// without the detail sliders, which have no local equivalent. A mask's Texture,
// Clarity and Dehaze are in its Detail sub-panel.
const MASK_SLIDERS: { key: keyof MaskTone; label: string }[] = [
  { key: "exposure", label: "Exposure" },
  { key: "contrast", label: "Contrast" },
  { key: "highlights", label: "Highlights" },
  { key: "shadows", label: "Shadows" },
  { key: "whites", label: "Whites" },
  { key: "blacks", label: "Blacks" },
  { key: "vibrance", label: "Vibrance" },
  { key: "saturation", label: "Saturation" },
];

function BasicMaskPanel() {
  const { Slider } = api.components;
  const { Stack } = api.ui;
  const scope = api.develop.useMaskScope();
  const t = api.i18n.useT();
  return (
    <Stack gap={2}>
      {MASK_SLIDERS.map((s) => (
        <Slider
          key={s.key}
          label={t(s.label)}
          value={snapToStep(scope.adj[s.key], 1)}
          min={-100}
          max={100}
          step={1}
          defaultValue={0}
          onChange={(v) => scope.setAdj({ [s.key]: v })}
          onCommit={() => scope.commit(`Mask ${s.label}`)}
        />
      ))}
    </Stack>
  );
}

export const BASIC_MASK_PANEL: MaskPanelContribution = {
  component: BasicMaskPanel,
  order: 10,
  owns: MASK_SLIDERS.map((s) => s.key),
};
