// Safelight — founded and principally authored by Anthony Reimche.
// Copyright (C) 2026 Anthony Reimche. Licensed under the GNU GPL v3 with an
// attribution-preservation term (GPL v3 §7b) — see LICENSE. This notice must
// be preserved in derived versions.

// Basic in the interface's language (Safelight 3.2.11, #326). Its text is keyed
// by the English: the panel reads it through api.i18n, and what it registers
// (the panel's title, Preferences ▸ Basic) Safelight translates under the same
// keys. Every locale file translates every key the extension shows.

import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { activate } from "../src/index";
import { BASIC_MASK_PANEL, BasicPanel } from "../src/BasicPanel";
import { React, initRuntime } from "../src/rt";
import { DETAIL_LABELS, DETAIL_SLIDERS } from "../src/settings";
import manifest from "../safelight.json";
import { fakeApi } from "./support/fake-api";

const LOCALES = join(dirname(fileURLToPath(import.meta.url)), "..", "locales");
const locale = (code: string): Record<string, string> =>
  JSON.parse(readFileSync(join(LOCALES, `${code}.json`), "utf8"));
const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

afterEach(cleanup);

/** Every key Basic shows: what it registers, and what its panels ask for in
 *  every state they have. */
function shownKeys(): Set<string> {
  const keys = new Set<string>();
  const rig = fakeApi({ settings: { [DETAIL_SLIDERS]: true } });
  activate(rig.api);
  for (const p of rig.panels) keys.add(p.title);
  for (const s of rig.settingsSections) {
    if (s.title) keys.add(s.title);
    for (const f of s.fields) {
      keys.add(f.label);
      if (f.hint) keys.add(f.hint);
      if (f.type === "select") for (const o of f.options) keys.add(o.label);
    }
  }
  keys.add(manifest.name);
  for (const labels of ["short", "full"]) {
    rig.setSetting(DETAIL_LABELS, labels);
    render(<BasicPanel />);
    cleanup();
  }
  const Mask = BASIC_MASK_PANEL.component;
  render(<Mask />);
  for (const k of rig.asked) keys.add(k);
  return keys;
}

describe("Basic in other languages", () => {
  it("declares the languages it ships, and needs the Safelight that reads them", () => {
    const files = readdirSync(LOCALES).map((f) => f.replace(/\.json$/, "")).sort();
    expect([...manifest.languages.available].sort()).toEqual(files);
    expect(manifest.minAppVersion).toBe("3.2.11");
  });

  it("translates every key it shows, in every language, with the same placeholders", () => {
    const keys = [...shownKeys()].sort();
    for (const code of manifest.languages.available) {
      const table = locale(code);
      expect(keys.filter((k) => !(k in table)), `${code} is missing`).toEqual([]);
      expect(Object.keys(table).filter((k) => !keys.includes(k)), `${code} has unused`).toEqual([]);
      for (const k of keys) expect(placeholders(table[k]), `${code} ${k}`).toEqual(placeholders(k));
    }
  });

  it("labels its sliders and Auto in the language in use", () => {
    const fr = locale("fr");
    const rig = fakeApi({ language: "fr", messages: fr });
    initRuntime(rig.api);
    const { container } = render(<BasicPanel />);
    const labels = rig.sliders(container).map((s) => s.label);
    expect(labels).toContain(fr.Exposure);
    expect(labels).toContain(fr.Highlights);
    expect(labels).not.toContain("Exposure");
    expect(rig.auto().title).toBe(fr["Auto tone"]);
  });

  it("labels the mask's sliders in the language in use, and keeps Undo's step names in English", () => {
    const de = locale("de");
    const rig = fakeApi({ language: "de", messages: de });
    initRuntime(rig.api);
    const Mask = BASIC_MASK_PANEL.component;
    const { container } = render(<Mask />);
    const exposure = rig.sliders(container)[0];
    expect(exposure.label).toBe(de.Exposure);
    exposure.onCommit?.();
    expect(rig.mask.commits).toEqual(["Mask Exposure"]);
  });
});
