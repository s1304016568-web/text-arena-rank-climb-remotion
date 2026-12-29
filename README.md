# Text Arena Rank Climb — Remotion Recreation

A Remotion recreation of the 8-second vertical motion graphic **“排名攀升动效”**: an AI model leaderboard where Alibaba's `qwen3.8-max` row climbs from rank 11 to rank 2 while the table tilts, tracks the row, settles with a green highlight, and finally pulls back to reveal the surrounding page.

![Preview frame](preview.jpg)

## Specs

| | |
|---|---|
| Resolution | 1080 × 1920 (9:16) |
| Frame rate | 30 fps |
| Length | 240 frames / 8.0 s |
| Composition | `TextArenaRankClimb` |
| Codec | H.264, CRF 18 |
| Audio | None (the reference track is silent) |
| Assets | None — every element is DOM/CSS, text and system fonts |

The reference clip's metadata: H.264, 1080 × 1920, 30 fps, 240 video frames, 8.0 s, with a silent AAC track. This recreation was checked against it frame by frame.

## Run it

Requires Node.js 20+ (tested on Node 26) and npm.

```bash
npm ci
npm run studio          # open Remotion Studio for scrubbing and tweaking

npm run render          # → out/text-arena-rank-climb.mp4
npm run still           # → out/preview.png (frame 225)
npm run typecheck       # tsc --noEmit
```

Render a custom frame or range:

```bash
npx remotion render src/index.ts TextArenaRankClimb out/check.mp4 \
  --frames=150-180 --codec=h264 --crf=18

npx remotion still src/index.ts TextArenaRankClimb out/f150.png --frame=150
```

Remotion downloads its own Chrome Headless Shell on first use. To reuse an existing browser, pass `--browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe"`.

On Windows, if PowerShell blocks the `npm.ps1` shim, call `npm.cmd` (or `npx.cmd`) instead. The scripts in `package.json` run unchanged from cmd/PowerShell after that.

## Motion map

All motion is a pure function of the current frame (`useCurrentFrame` + `interpolate` / `spring`), so seeks, previews and exports are deterministic.

| Frames | What happens |
|---|---|
| 0–40 | The table and the featured row enter with a spring; the camera starts close, blurred and strongly tilted (scale 1.72, rotateX 57°, rotateY −20°, rotateZ −5.6°). |
| 38–158 | The Alibaba row rises from rank 11 to rank 2. Each row it passes eases down one row (displacement ±7 frames around its pass point). The camera follows the row. |
| 156–181 | Landing pulse: the featured row settles onto rank 2, a green outline flashes, the page shakes slightly and motion blur returns for a few frames. |
| 178–230 | The camera pulls back and flattens (scale → 0.76, rotateX → 1.2°, rotateY/Z → 0). Page chrome (navigation, title, stats, filters, table header) fades from 12% to fully visible across 184–225. |
| 230–240 | Hold on the complete leaderboard with Qwen at rank 2. |

The reference timing and the row positions were measured from the supplied clip; the same constants live in `src/TextArenaRankClimb.tsx` and `src/theme.ts`.

## Layout & design notes

- **Page**: warm paper background (`#e9e7e2`) with a central radial highlight; a 1500 px-wide white table sits in a 3D perspective (`perspective: 1800px`). The visible content is 1408 px wide.
- **Columns**: `210px 520px 290px 190px 198px` — rank, lab/model, score, model rank, spread.
- **Highlight**: the active row is raised 48 px with a soft green shadow before impact, a green 2 px border, a pale green gradient fill and a progress bar that grows from frame 25 to 158.
- **Type**: Arial/Helvetica for UI, Georgia for the `Text Arena` wordmark, Menlo/Consolas for lab names. No webfonts or images are downloaded.
- **Colors**: ink `#3e3b38`, muted `#6d6761`, table border `#e8e5df`, green accent `#35b566`, bar gradient `#25c864 → #87e99f`, link blue `#0b55ff`.
- **Shadows/light**: a vignette multiplies over the scene, and a green radial glow screens in during the impact pulse. The camera wrapper gets a dynamic blur.

See [docs/reference-analysis.md](docs/reference-analysis.md) for the frame-by-frame study and the verification numbers.

## Repository map

```
src/
  index.ts                      registerRoot
  root.tsx                      Composition registration (240 f, 30 fps, 1080×1920)
  TextArenaRankClimb.tsx        timeline, camera, layout and compositing
  theme.ts                      table geometry and font stacks
  components/
    PageChrome.tsx              nav, title, stats, filters, table head
    TableRow.tsx                one leaderboard row (normal or highlighted)
    LabLogo.tsx                 text-only lab marks
  data/
    models.ts                   leaderboard snapshot shown in the clip
docs/reference-analysis.md      keyframe/colour/timing/transition study
preview.jpg                     rendered frame 225
package-lock.json               dependency lockfile
```

## Data provenance

The leaderboard rows, scores, dates and model names reproduce what is visible in the reference clip; they are hard-coded in `src/data/models.ts` and are **not** fetched from a live ranking. The clip's on-screen snapshot is dated “Aug 1, 2026”. This is an editorial visual recreation and is not affiliated with Alibaba, the other labs, or Text Arena/LMArena. Brand names and marks belong to their respective owners.

The reference video itself is not included in this repository.
