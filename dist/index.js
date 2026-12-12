//#region src/rt.ts
var e, t;
function n(n) {
	t = n, e = n.react;
}
//#endregion
//#region src/settings.ts
var r = "detailSliders", i = "detailLabels", a = {
	title: "Basic",
	order: 40,
	keywords: [
		"highlight detail",
		"shadow detail",
		"micro-contrast",
		"sliders",
		"labels"
	],
	fields: [{
		key: r,
		label: "Highlight & shadow detail sliders",
		hint: "Adds a Detail slider under Highlights and under Shadows.",
		type: "boolean",
		default: !1
	}, {
		key: i,
		label: "Detail slider labels",
		hint: "Applies while the detail sliders are shown.",
		type: "select",
		default: "short",
		options: [{
			value: "short",
			label: "Detail"
		}, {
			value: "full",
			label: "Highlight Detail, Shadow Detail (may wrap)"
		}]
	}]
};
function o(e) {
	let t = e.settings.get(i, void 0), n = a.fields.find((e) => e.key === i);
	t !== void 0 && n?.type === "select" && (n.options.some((e) => e.value === t) || e.settings.set(i, n.default));
}
//#endregion
//#region src/BasicPanel.tsx
var s = [
	{
		key: "exposure",
		label: "Exposure"
	},
	{
		key: "contrast",
		label: "Contrast"
	},
	{
		key: "highlights",
		label: "Highlights"
	},
	{
		key: "highlightDetail",
		label: "Highlight Detail",
		icon: "core.highlights",
		short: "Detail",
		detail: !0
	},
	{
		key: "shadows",
		label: "Shadows"
	},
	{
		key: "shadowDetail",
		label: "Shadow Detail",
		icon: "core.shadows",
		short: "Detail",
		detail: !0
	},
	{
		key: "whites",
		label: "Whites"
	},
	{
		key: "blacks",
		label: "Blacks"
	},
	{
		key: "texture",
		label: "Texture"
	},
	{
		key: "clarity",
		label: "Clarity"
	},
	{
		key: "dehaze",
		label: "Dehaze"
	},
	{
		key: "vibrance",
		label: "Vibrance"
	},
	{
		key: "saturation",
		label: "Saturation"
	}
], c = s.map((e) => e.key), l = (e, t) => {
	let n = (String(t).split(".")[1] ?? "").length;
	return Number((Math.round(e / t) * t).toFixed(n));
};
function u(n, r) {
	let i = () => t.settings.get(n, r), [a, o] = e.useState(i);
	return e.useEffect(() => t.settings.onChange(() => o(i())), []), a;
}
function d() {
	let { Panel: n, Slider: a, AutoButton: o } = t.components, { Stack: c } = t.ui, d = t.stores.useDevelopStore, f = d((e) => e.params), p = d((e) => e.setParam), m = d((e) => e.commitEdit), h = d((e) => e.histogram != null), g = u(r, !1), _ = u(i, "short") === "full", v = t.i18n.useT();
	return /* @__PURE__ */ e.createElement(n, {
		id: "Basic",
		title: v("Basic")
	}, /* @__PURE__ */ e.createElement(o, {
		onClick: () => void t.develop.autoAdjust.tone(),
		disabled: !h,
		title: v("Auto tone")
	}), /* @__PURE__ */ e.createElement(c, { gap: 2 }, s.filter((e) => g || !e.detail).map((t) => {
		let n = t.key === "exposure", r = n ? .1 : 1, i = _ ? t.label : t.short ?? t.label, o = i !== t.label, s = /* @__PURE__ */ e.createElement(a, {
			key: t.key,
			icon: t.icon ?? `core.${t.key}`,
			label: v(i),
			value: l(f[t.key], r),
			min: n ? -5 : -100,
			max: n ? 5 : 100,
			step: r,
			allowOverRange: n || void 0,
			onChange: (e) => p(t.key, e),
			onCommit: () => void m(t.label)
		});
		return o ? /* @__PURE__ */ e.createElement("div", {
			key: t.key,
			role: "group",
			"aria-label": v(t.label),
			title: v(t.label)
		}, s) : s;
	})));
}
var f = [
	{
		key: "exposure",
		label: "Exposure"
	},
	{
		key: "contrast",
		label: "Contrast"
	},
	{
		key: "highlights",
		label: "Highlights"
	},
	{
		key: "shadows",
		label: "Shadows"
	},
	{
		key: "whites",
		label: "Whites"
	},
	{
		key: "blacks",
		label: "Blacks"
	},
	{
		key: "vibrance",
		label: "Vibrance"
	},
	{
		key: "saturation",
		label: "Saturation"
	}
];
function p() {
	let { Slider: n } = t.components, { Stack: r } = t.ui, i = t.develop.useMaskScope(), a = t.i18n.useT();
	return /* @__PURE__ */ e.createElement(r, { gap: 2 }, f.map((t) => /* @__PURE__ */ e.createElement(n, {
		key: t.key,
		label: a(t.label),
		value: l(i.adj[t.key], 1),
		min: -100,
		max: 100,
		step: 1,
		defaultValue: 0,
		onChange: (e) => i.setAdj({ [t.key]: e }),
		onCommit: () => i.commit(`Mask ${t.label}`)
	})));
}
var m = {
	component: p,
	order: 10,
	owns: f.map((e) => e.key)
}, h = "safelight.basic.tone", g = "safelight.basic.display", _ = "safelight.basic.presence", v = "safelight.basic.band-detail", y = "safelight.basic.vibrance";
function b(e) {
	let t = (t) => e >= 2 ? t : "";
	return {
		v2: t,
		pick: (t, n) => e >= 2 ? n : t,
		clampInput: t("\n    c = clamp(c, 0.0, 1.0);")
	};
}
var x = "  {\n    float L = max(luma(lin), 1e-4);\n    float Lx = L * exp2(E);\n    float L1 = slToneHighlights(Lx, E, H);\n    float cameraLift = uApplyBaseCurve ? uBaselineShadows : 0.0;\n    float L2 = basicShadows(slToneShadows(L1, cameraLift), S);\n    float curveRatio = 1.0;\n    if (abs(H) > 0.001 || abs(S) > 0.001) {\n      // Floored after Exposure (as localToneBlend is): under the curves' own\n      // 1e-4 floor a region's Shadows gain would grow as Exposure goes down.\n      float Bx = max(slLocalToneBase(srcUv, L) * exp2(E), 1e-4);\n      float B1 = slToneHighlights(Bx, E, H);\n      // The Highlights curve over the default one, for the pixel and for its\n      // region, blended as L1 is below. L1 is still the pixel's curve here.\n      if (abs(H) > 0.001) {\n        curveRatio = mix(\n          L1 / slToneHighlights(Lx, E, 0.0),\n          B1 / slToneHighlights(Bx, E, 0.0), abs(H));\n      }\n      L1 = mix(L1, Lx * B1 / Bx, abs(H));\n      float C1 = slToneShadows(L1, cameraLift);\n      float CB = slToneShadows(B1, cameraLift);\n      L2 = mix(basicShadows(C1, S), C1 * basicShadows(CB, S) / CB, abs(S));\n    }\n    // slSceneLuma undoes only the default shoulder, on the same pixel/region\n    // blend the edit above used, so Highlights carries into it.\n    if (uApplyToneShoulder) slShoulderGain = Lx * curveRatio / max(L1, 1e-6);\n    lin = retargetLuma(lin, L, L2);\n    // Hunt effect: restore colourfulness lost by pulling bright values down.\n    if (H < -0.001) {\n      float pulled = clamp(Lx - L1, 0.0, 1.0);\n      lin = mix(vec3(luma(lin)), lin, 1.0 + pulled * HI_SAT);\n    }\n  }", S = "float basicShadows(float x, float S) {\n#if SL_PROCESS_VERSION >= 2\n  if (abs(S) <= 0.001) return x;\n  float x0 = max(x, 1e-4);\n  float w = 0.5 * exp(-3.0 * x0);\n  float halfGain = 1.0 - w + w * pow(x0, S > 0.0 ? -0.175 : 0.4);\n  float reach = 1.0 - smoothstep(-3.5, 0.0, log2(x0 / 0.18));\n  return x0 * pow(halfGain, 2.0 * abs(S) * reach);\n#else\n  return slToneShadows(x, S);\n#endif\n}", C = "\n  float slShoulderGain = 1.0;", w = (e) => {
	let { v2: t, pick: n } = b(e);
	return `  // Integrated tonal pipeline: exposure, highlights, and shadows are applied as
  // a single shoulder-based tone map instead of sequential independent operations.
  // Where the shoulder applies, exposure can't create unbounded values (no
  // blow-out); a display transform that skips it takes that headroom instead.
  // Either way highlight recovery works even at high exposure (+3..+5 EV).
  float E = uExposure;
  float H = clamp(uHighlights / 100.0, -1.0, 1.0);
  float S = clamp(uShadows / 100.0, -1.0, 1.0);${t(C)}
  ${n("{\n    float L = max(luma(lin), 1e-4);\n\n    // Exposure: true linear gain (×2 per stop)\n    float Lx = L * exp2(E);\n\n    // Filmic shoulder: piecewise curve — linear below knee, smooth Reinhard\n    // compression above, keeping blown values out of display space wherever\n    // it applies. Highlights slider controls the knee position:\n    //   H < 0 (recover): lower knee → more of the range gets compressed\n    //   H > 0 (brighten): raise knee → more headroom before compression\n    float knee = 0.85;\n    float rolloff = 0.5;\n    if (H < 0.0) {\n      knee = mix(0.85, 0.15, -H);\n      rolloff = mix(0.5, 0.2, -H);\n    } else if (H > 0.0) {\n      knee = mix(0.85, 2.0, H);\n      rolloff = mix(0.5, 1.5, H);\n    }\n    // Slope at the knee is (1-knee)/rolloff; clamp so it never exceeds 1.0,\n    // otherwise midtones just above a low knee get lifted instead of compressed.\n    rolloff = max(rolloff, 1.0 - knee);\n    // Scale rolloff with sqrt of gain — enough to preserve highlight separation\n    // at moderate exposure but lets high exposure (+5) push the image toward white\n    rolloff *= max(exp2(max(E, 0.0) * 0.5), 1.0);\n\n    float Lsc = Lx;\n    if (Lx > knee) {\n      float excess = Lx - knee;\n      Lsc = knee + (1.0 - knee) * excess / (excess + rolloff);\n    }\n    // A transform with its own roll-off keeps the headroom: only recovery\n    // (H < 0) blends the shoulder back in, in proportion to the slider.\n    if (!uApplyToneShoulder) Lsc = mix(Lx, Lsc, max(-H, 0.0));\n\n    lin = retargetLuma(lin, L, Lsc);\n\n    // Hunt effect: restore colourfulness lost by pulling bright values down\n    if (H < -0.001 && Lx > knee) {\n      float pulled = clamp(Lx - Lsc, 0.0, 1.0);\n      float Lr = luma(lin);\n      lin = mix(vec3(Lr), lin, 1.0 + pulled * HI_SAT);\n    }\n\n    // Highlight lift (H > 0): gamma brighten the upper zone\n    if (H > 0.001) {\n      float Lcur = max(luma(lin), 1e-4);\n      float hw = smoothstep(0.3, 0.9, Lcur);\n      float gamma = mix(1.0, 0.5, H);\n      float newLcur = mix(Lcur, pow(Lcur, gamma), hw * H);\n      // The gamma lift darkens values above white; without the shoulder those\n      // are the transform's headroom, so the lift may only brighten.\n      if (!uApplyToneShoulder) newLcur = max(newLcur, Lcur);\n      lin = retargetLuma(lin, Lcur, newLcur);\n    }\n\n    // Shadows: gamma toe weighted toward the dark end, fading out in highlights\n    if (abs(S) > 0.001) {\n      float Lcur = max(luma(lin), 1e-4);\n      float shW = exp(-3.0 * Lcur);\n      float gamma = S > 0.0 ? mix(1.0, 0.65, S) : mix(1.0, 1.8, -S);\n      float newLcur = mix(Lcur, pow(Lcur, gamma), shW * abs(S));\n      lin = retargetLuma(lin, Lcur, newLcur);\n    }\n  }", x)}`;
}, T = (e) => {
	let { clampInput: t } = b(e);
	return `  // Whites (display space): endpoint control for the bright end.
  // Gamma-based adjustment weighted by cubic peaking at white.
  if (abs(uWhites) > 0.001) {${t}
    float wAmt = uWhites / 100.0;
    float L = max(luma(c), 1e-4);
    float wW = L * L * L;
    float gamma = wAmt > 0.0 ? mix(1.0, 0.5, wAmt) : mix(1.0, 1.9, -wAmt);
    float newL = mix(L, pow(L, gamma), wW);
    c = c * (newL / L);
    c = clamp(c, 0.0, 1.0);
  }

  // Blacks (display space): endpoint control for the dark end.
  // Gamma-based adjustment weighted by cubic peaking at black.
  if (abs(uBlacks) > 0.001) {${t}
    float bAmt = uBlacks / 100.0;
    float L = max(luma(c), 1e-4);
    float bW = (1.0 - L) * (1.0 - L) * (1.0 - L);
    float gamma = bAmt > 0.0 ? mix(1.0, 0.55, bAmt) : mix(1.0, 2.2, -bAmt);
    float newL = mix(L, pow(L, gamma), bW);
    c = c * (newL / L);
    c = clamp(c, 0.0, 1.0);
  }

  // Contrast: luminance-based S-curve (always safe: display values in [0,1]).
  float ck = (uContrast / 100.0) * 0.8;
  if (abs(ck) > 0.001) {${t}
    float L = luma(c);
    float Lnew = clamp(L + ck * L * (1.0 - L) * (2.0 * L - 1.0), 0.0, 1.0);
    c = c * (Lnew / max(L, 1e-4));
    c = clamp(c, 0.0, 1.0);
  }`;
}, E = (e) => {
	let { clampInput: t } = b(e);
	return `  // Dehaze: dark channel prior with global atmospheric light estimate.
  if (abs(dehAmt) > 0.001) {${t}
    // Local dark channel from a medium blur
    vec3 localBlur = textureLod(uImage, srcUv, 4.0).rgb;
    if (!uLinear) localBlur = srgbToLinear(localBlur);
    localBlur = linearToSrgbU(localBlur);
    float dc = min(min(localBlur.r, localBlur.g), localBlur.b);
    // Atmospheric light: global estimate from the coarsest mip
    vec3 globalBlur = textureLod(uImage, vec2(0.5, 0.5), 9.0).rgb;
    if (!uLinear) globalBlur = srgbToLinear(globalBlur);
    globalBlur = linearToSrgbU(globalBlur);
    float A = clamp(max(max(globalBlur.r, globalBlur.g), globalBlur.b), 0.5, 0.98);
    // Transmission: normalize dark channel by atmospheric light
    float t_est = clamp(1.0 - dehAmt * 1.2 * dc / max(A, 0.5), 0.12, 1.0);
    c = (c - vec3(A) * (1.0 - t_est)) / max(t_est, 0.12);
    // Saturation restoration: haze washes out color
    float dl = luma(c);
    c = mix(vec3(dl), c, 1.0 + dehAmt * 0.4);
    c = clamp(c, 0.0, 1.0);
  }
  // Clarity: broad local contrast, midtone-focused. A plain broad mip blur
  // averages ACROSS hard edges, so rawLuma - blur overshoots in a band as wide
  // as the blur radius -- that band IS the halo, and masking/clamping it can only
  // attenuate, never remove it. The fix is to make the broad reference EDGE-AWARE:
  // a bilateral blur over 16 mip-blurred taps (two rings), each weighted by luma
  // similarity to the centre so taps across an edge are dropped. The reference
  // then tracks the local side of every boundary, rawLuma - base is ~0 at edges
  // (no ring), and only within-region midtone texture is lifted. CLAR_EDGE is the
  // edge stop: smaller = holds edges harder (less halo), larger = smoother.
  float midMask = 1.0 - pow(clamp(abs(luma(c) - 0.5) * 1.6, 0.0, 1.0), 3.0);
  if (abs(clarAmt) > 0.001) {
    // Edge-aware reference. Each broad tap is blended TOWARD the centre by its
    // luma-similarity weight: a same-side tap contributes its value, a tap across
    // an edge (incl. a mip tap that straddles one) contributes the centre value
    // instead. So the reference equals the local side at every boundary -- no
    // cross-edge averaging (no halo) and no pull from intermediate taps (no ghost
    // outline). rawLuma - base is ~0 at edges and in flats, nonzero only for
    // within-region midtone texture. CLAR_EDGE = edge stop (smaller = stricter).
    const float CLAR_EDGE = 0.08;
    float cen = rawLuma;
    float base = cen;            // centre tap
    for (int i = 0; i < 8; i++) {
      float a = float(i) * 0.7853981634;   // i * 2*pi/8
      vec2 dir = vec2(cos(a), sin(a));
      float s1 = lumaLod(srcUv + dir * 0.016, 3.0);
      float w1 = exp(-(s1 - cen) * (s1 - cen) / (2.0 * CLAR_EDGE * CLAR_EDGE));
      base += mix(cen, s1, w1);
      float s2 = lumaLod(srcUv + dir * 0.034, 4.0);
      float w2 = exp(-(s2 - cen) * (s2 - cen) / (2.0 * CLAR_EDGE * CLAR_EDGE));
      base += mix(cen, s2, w2);
    }
    base /= 17.0;               // centre + 16 taps
    c += (cen - base) * clarAmt * 1.5 * midMask;
  }
  // Texture: edge-aware micro-detail (LOD 0.75) — fine surface detail like
  // skin pores and fabric weave, suppressed at strong edges to avoid halos.
  if (abs(texAmt) > 0.001) {
    float fineBlur = lumaLod(srcUv, 0.75);
    float texDetail = rawLuma - fineBlur;
    float broadBlur = lumaLod(srcUv, 2.5);
    float edgeStrength = abs(rawLuma - broadBlur);
    float edgeMask = 1.0 - smoothstep(0.02, 0.12, edgeStrength);
    texDetail = clamp(texDetail, -0.08, 0.08);
    c += texDetail * texAmt * 2.5 * edgeMask;
  }`;
}, D = (e) => {
	let { pick: t } = b(e);
	return `  // Band-limited detail (highlight / shadow). Tonal recovery and lift compress a
  // luminance band, which dulls its micro-contrast (cloud texture, shadow detail).
  // A luminance curve can't add it back without also moving other tones that overlap
  // in luma (sky vs lit foliage), so restore LOCAL contrast instead — confined to the
  // band where the pixel ended up, clamped to limit edge overshoot (anti-halo).
  //
  // Each band's gain = an auto term (engaged by recovery/lift so a tone move never
  // flattens texture on its own) + the user's Highlight/Shadow Detail slider
  // (bidirectional: + crisper, - smoother). At the slider's default of 0 the highlight
  // term is identical to the original recovery-coupled restore. The shadow auto term is
  // gentler than the highlight one because the dark band is where sensor noise lives.
  // Version 2's Highlights and Shadows keep texture themselves (local-tone.ts), so
  // there each band's gain is its Detail slider alone.
  float bandDet = clamp(rawLuma - lumaLod(srcUv, 2.0), -0.15, 0.15);
  float hiGain = ${t("(H < 0.0 ? -H : 0.0) + ", "")}uHighlightDetail / 100.0;
  if (abs(hiGain) > 0.001) {
    float hiZone = smoothstep(0.45, 0.78, luma(c));
    c += bandDet * hiGain * hiZone * BAND_DETAIL;
  }
  float shGain = ${t("(S > 0.0 ? 0.5 * S : 0.0) + ", "")}uShadowDetail / 100.0;
  if (abs(shGain) > 0.001) {
    float shZone = 1.0 - smoothstep(0.12, 0.45, luma(c));
    c += bandDet * shGain * shZone * BAND_DETAIL;
  }
  ${t("c = clamp(c, 0.0, 1.0);", "")}`;
}, O = (e) => {
	let { pick: t } = b(e);
	return `  ${t("c = applyVibSat(c, uVibrance, uSaturation);", "if (abs(uVibrance) >= 0.1 || abs(uSaturation) > 0.1)\n    c = applyVibSat(c, uVibrance, uSaturation);")}`;
}, k = (e) => ({
	key: e,
	glslType: "float",
	default: 0
});
function A(e, t, n, r, i, a, { helpers: o, sleepsAtRest: s = !1 } = {}) {
	let c = Object.keys(i);
	return {
		id: e,
		name: t,
		phase: n,
		anchor: r,
		glsl: a,
		...o ? { helpers: o } : {},
		uniforms: c.map(k),
		...s ? { dormantWhen: Object.fromEntries(c.map((e) => [e, 0])) } : {},
		derive: (e) => Object.fromEntries(Object.entries(i).map(([t, n]) => [t, e[n]]))
	};
}
function j(e) {
	return [
		A(h, "Exposure, Highlights & Shadows", "scene-linear", "tone", {
			uExposure: "exposure",
			uHighlights: "highlights",
			uShadows: "shadows"
		}, w(e), { helpers: e >= 2 ? S : void 0 }),
		A(g, "Whites, Blacks & Contrast", "display-adjust", "display-basic", {
			uWhites: "whites",
			uBlacks: "blacks",
			uContrast: "contrast"
		}, T(e), { sleepsAtRest: !0 }),
		A(_, "Dehaze, Clarity & Texture", "display-adjust", "presence", {
			uTexture: "texture",
			uClarity: "clarity",
			uDehaze: "dehaze"
		}, E(e), { sleepsAtRest: !0 }),
		A(v, "Highlight & Shadow Detail", "display-adjust", "band-detail", {
			uHighlightDetail: "highlightDetail",
			uShadowDetail: "shadowDetail"
		}, D(e), { sleepsAtRest: e >= 2 }),
		A(y, "Vibrance & Saturation", "display-adjust", "vibrance", {
			uVibrance: "vibrance",
			uSaturation: "saturation"
		}, O(e), { sleepsAtRest: e >= 2 })
	];
}
//#endregion
//#region src/index.tsx
var M = "core.basic", N = 3;
function P(e) {
	n(e);
	for (let t of j(3)) e.registerProcessingStage(t);
	e.registerPanel({
		id: M,
		title: "Basic",
		component: d,
		defaultDock: {
			module: "develop",
			direction: "right",
			order: 5,
			width: 280,
			height: 220
		},
		modules: ["develop"],
		onReset: () => void e.stores.useDevelopStore.getState().resetParams(c, "Reset Basic"),
		mask: m
	}), o(e), e.registerSettings(a);
}
//#endregion
export { N as LINE, M as PANEL_ID, P as activate };

//# sourceMappingURL=index.js.map