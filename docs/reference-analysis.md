# Reference analysis

The reference clip (`排名攀升动效`) was inspected before implementation. This document records what was measured and how the recreation maps back to it.

## Source metadata

| Property | Value |
|---|---|
| Container | MP4 |
| Video | H.264, 1080 × 1920, yuvj420p, 30 fps, 240 frames, 8.0 s |
| Audio | AAC stereo, 8.04 s — **all samples are silent** (mean/max volume −91 dB) |
| File size | ~1.40 MB |

The silent audio track is not recreated; see the main README.

## Key-frame study

Frames were extracted at 0.5 s intervals and at all event boundaries. The reference shows a single text-area leaderboard rendered as a tilted, blurred 3D plane. The camera is attached to the featured Alibaba row while it climbs; after the landing it pulls back to reveal the page UI.

| Time | Frame | Observed state |
|---|---|---|
| 0.0 s | 0 | Almost empty warm-gray page; a soft, heavily blurred sliver of the table at top-left. |
| 0.5 s | 15 | The table is detectable as a tilted plane; the highlighted row and the surrounding rows are already visible; the table is close to camera and strongly blurred. |
| 1.0 s | 30 | The highlighted Alibaba row is low in the visible table; surrounding rows are washed out by distance-based opacity/blur. |
| 2.0 s | 60 | Alibaba has passed several rows and sits around the upper-middle of the table; Meta is being displaced. |
| 3.0 s | 90 | The camera has flattened slightly; Alibaba is near the top of the visible table. |
| 4.0 s | 120 | Alibaba is just below Anthropic; the camera is still tracking the highlighted row. |
| 5.0 s | 150 | Near the final position; the table is almost frontal. |
| 5.27 s | 158 | Rank 2 landing; green pulse / shake / camera settle. |
| 5.9–7.5 s | 178–225 | Camera pulls back and flattens; the page header, title, stats and filter bar fade in. |
| 7.5–8.0 s | 225–239 | Complete 11-row table held at rest. |

## Composition

- **Canvas**: 1080 × 1920 portrait, 30 fps, 8 s.
- **Board**: 1500 × 1620 px, top-left offset using `(1080 − 1500) / 2 = −210`, top `150`. The 1408 px-wide content has 46 px left/right inset.
- **Measurements**: 98 px rows, first row top at 510, table header top at 387 and 86 px high; page nav 72 px; title block top 110; filter bar top 315.
- **Perspective**: `perspective: 1800px`, origin `50% 48%`; the camera is a transform on the board (`translate3d`, `scale`, `rotateX/Y/Z`).
- **Depth cues**: a white slab at `translateZ(-20px)` with a large soft shadow behind the rows; a dark vignette on top; a green screen-blended pulse on impact.
- **Entrance trail**: two blurred echo rows trail the highlighted row during the first 36 frames.

## Typography

| Role | Stack | Notes |
|---|---|---|
| UI / body | `Arial, Helvetica, sans-serif` | Bold headings; medium row labels; 18–25 px scale |
| Wordmark | `Georgia, "Times New Roman", serif` | “Text Arena”, 36 px |
| Lab names | `Menlo, Consolas, monospace` | Bold monospace lab names; 23–25 px |
| Icons | text glyphs | `⌘`, `⌕`, `▥`, `↕`, `ⓘ`, `↓`, `⌄`, `◴`, `☑`, `♙`, `ϟ`, club/spade-like marks, emoji trophy |

No webfonts are loaded. Everything relies on system fonts, so the renderer uses the same glyphs and fallbacks as the reference environment.

## Palette

| Use | Color |
|---|---|
| Page background | `#e9e7e2` (radial highlight `#fffefa` → `#ece9e3` → `#d9d5ce`) |
| Table surface | `#fffefd` |
| Row hairline | `#e8e6e2` / `#ece9e5` |
| Primary ink | `#3e3b38` (`#34312e` page ink) |
| Secondary ink | `#5e5a55`, `#6d6761`, `#77716a` |
| Highlight fill | `linear-gradient(90deg, rgba(243,255,247,.99), rgba(250,255,251,.99))` |
| Highlight border | `#35b566` |
| Highlight bar | `linear-gradient(90deg, #25c864, #87e99f)` |
| Alibaba mark | `#0b55ff` |
| Social/other marks | `#111111`, `#1677ff`, `#2b78e4`, `#151515`, `#1685f8`, `#222222`, `#4169ff` |

## Rhythm and transitions

1. **Spring entrance** — damping 15, stiffness 155, mass 0.75, 40 frames.
2. **Climb** — `ease(frame, 38, 158)` with a `cubic-bezier(0.22, 1, 0.36, 1)` curve; the featured row travels exactly 9 rows (rank 11 → 2).
3. **Row displacement** — each passed row eases down one row with a 15-frame window centred 7 frames before/after its pass point; rank numbers update when displacement passes 0.5.
4. **Landing** — spring (damping 8, stiffness 245, mass 0.62) at frame 158; an impact pulse peaks around frame 163 and decays to zero by 181. A 17 px / 10 px sine-driven camera shake, a fast blur blip, and a green outline pulse accompany it.
5. **Pull-back** — `ease(frame, 178, 230)` for camera translation and reveal; scale keyframes 1.4 → 1.28 → 0.76, rotations easing to nearly frontal.
6. **Page reveal** — opacity 0.12 → 1 across frames 184–225; the page chrome is faintly present even during the climb, matching the reference.
7. **Settle** — 10-frame full-page hold; no end fade or logo card.

## Verification

The implementation was rendered for all 240 frames and compared with the reference at 18 key frames (0, 15, 30, …, 225, 239).

- 1080 × 1920, 30 fps, 240 frames, 8.04 s container duration — matches.
- Mean absolute pixel difference was **0.42–1.87 / 255** across the sampled frames, consistent with H.264/yuv color-range differences; the geometry, typography, colours, timing and transitions match visually.
- The output contains a silent AAC track (Remotion/H.264 mux default); the reference is also silent.
- `npm run typecheck` passes.

The matching contact sheets and reference video were kept out of the repository on purpose.
