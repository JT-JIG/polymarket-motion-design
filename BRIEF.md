# Brief — "all roads lead to Polymarket" (7s brand loop)

## What the reference does (verified frame by frame, Dec 17, 2026)
@meowdesigner's 7.03s Hyperliquid film is a rapid logo-hero montage. The logo
mark is the only constant; everything else flashes around it:

- 0.0–3.5s: hard cuts every ~0.2–0.4s — phone splash, huge cropped wordmark
  type on near-black, pill row (BUILD / TRADE / logo+wordmark / TECH), logo
  construction crosshair on white, mint category list, app-icon trio on a
  teal gradient, a social profile card, a chat input pill. Motifs repeat.
- ~3.5s: city skyline at dusk, logo glowing as a beacon on the tallest tower.
- 4.0–5.3s: pace eases — logo alone on gradient, phone splash again, app-icon
  spec card on white.
- 5.5–6.2s: category list holds (Perps / Spot / Vaults / Staking / LOGO /
  HyperEVM / HyperCore / Order book / Finance) — the logo replaces one line.
- 6.25–7.03s: black frame, small white logo glowing centre-left. Clean loop point.
- Palette: mint/teal gradients, near-black, white. Huge negative space.
  Type is either tiny and precise or enormous and cropped. Audio ~-14.9 LUFS.

## Polymarket mapping (same structure, our truth)
Concept: every question, every category, every road leads to one market.
On-screen copy lock — nothing else appears:
- "Trade on anything."
- Pill row: PREDICT / TRADE / Polymarket wordmark / MARKETS
- Probability motif: YES 65¢ / NO 35¢ (sums to $1.00 — price is probability)
- Category list: Politics / Sports / Crypto / Culture / LOGO / Finance /
  Economics / Weather / World
- End: white Polymarket mark glowing on black. No tagline card, no URL.

Brand lock: Poly Blue #2E5CFF, black, white. Inter. Official logos from
`assets/` only (icon-blue.svg app tile, logo-black/white/blue wordmarks).
Never redraw, recolour outside black/white/Poly Blue, or stretch the mark.

## Beat map (7.0s, 1920×1080, 30fps, seamless loop)
Rapid montage — hard cuts on the beat, logo mark present in every shot:
1. 0.00 Phone splash: white phone edge-cropped right, Polymarket mark + "Trade on anything." small and precise.
2. 0.25 Huge cropped type on near-black: "POLY" top, "market" bottom, blue mark glowing centre.
3. 0.50 Pill row on white: PREDICT / TRADE (Poly Blue) / logo+Polymarket / MARKETS, sliding left.
4. 0.75 Logo construction: white, hairline crosshair + grid ticks, black mark centre, tiny spec labels.
5. 1.00 Category list on Poly Blue (white type), logo replacing the middle line.
6. 1.25 App-icon trio on blue gradient: chart icon / % icon / Polymarket app tile, in a frosted pill.
7. 1.50 Probability card: "YES 65¢" blue pill vs "NO 35¢" grey pill, one clean market question above in Inter. Question lock: "Will it happen?" — generic, no real event, no real odds claim.
8. 1.75 Construction crosshair again (motif repeat, mark slightly larger).
9. 2.00 Huge cropped type again, mark white this time.
10. 2.25 Chat/search pill on white: mark + "Ask anything…" typing cursor.
11. 2.50 Pill row repeat, faster slide.
12. 2.75 Category list repeat, highlight line moves.
13. 3.00 App-icon trio repeat.
14. 3.25 Probability card repeat, YES ticks 64¢ → 65¢ (NO 36¢ → 35¢, still sums to $1).
15. 3.50 City skyline at dusk, blue-graded, white Polymarket mark glowing as beacon on the tallest tower. Generic skyline, not the reference image.
16. 4.00 Mark alone centred on Poly Blue gradient, slow scale breathe. Pace eases.
17. 4.50 Phone splash again, fuller frame.
18. 5.00 App-icon spec card: blue tile centre-right, hairline measurements, tiny labels ("Poly Blue #2E5CFF", "Inter").
19. 5.50 Category list hold on Poly Blue, lines fade in sequence, logo line pulses once.
20. 6.25 Black. Small white mark glowing centre-left, soft bloom, holds to 7.00. Loop back to beat 1.

## Motion rules
- Hard cuts only in the montage; no fades, no slides between scenes.
- The mark never distorts, never spins, never bounces. It is placed, scaled, lit.
- Negative space is the design: most frames are 80% empty. Resist filling them.
- Type: Inter only. Tiny-and-precise or huge-and-cropped, nothing in between.
- One blue: #2E5CFF. Gradients go blue → deep navy/black or blue → white, never teal/mint.
- No ghosting, no double exposure, no leftover scene under a cut.

## Sound (original, do not copy the reference track)
- Minimal electronic pulse, cuts land on ticks; soft whoosh only on the city
  reveal (3.50) and list hold (5.50); single low thud + bloom on the end mark.
- -14 LUFS integrated, true peak ≤ -1 dBTP. Song/SFX source + licence recorded in `out/`.

## Gates
1. Proof: beats 1–8 (0–2s) + beat 20 end hold at 1920×1080. JT approves the
   montage rhythm and mark treatment before the full build.
2. Full 7s assembly, mobile preview first, JT approves, then final render.
3. Push to `out/` with commit link or attach mp4 directly. State source
   resolution honestly; an upscale is labelled an upscale.

## App recording material (supplied by JT, Dec 17, 2026)
Raw recording: 111.7s, 720×1560, logged-out Polymarket mobile web. Raw file is
NOT in this repo. Cleaned clips/stills in `assets/app-clips/` + `assets/app-stills/`
(crop 720×1270 from y=110: status bar, Dynamic Island and browser bar removed;
app nav kept; no account, balance, wallet or personal data visible).

- `01-markets-home` — All markets, Yes/No cards, 2028 Election tab
- `02-btc-up-or-down` — BTC Up or Down 5m countdown, Price To Beat, Up/Down
- `03-perps-discover` — Perps: "Trade stocks, crypto, indices, and commodities 24/7"
- `04-leaderboard` — Biggest monthly wins, Top traders P&L
- `05-competitions` — Pre-IPO Trading Competition, $50K prize pool
- `06-all-assets` — GOLD/NVDA/US100/AMZN/SOL sparklines list
- `07-combos-live` — NFL Combos, SF 85¢ / LAC 16¢
- `08-market-chart-yes-no` — probability chart + Buy Yes / Buy No buttons.
  Crop to chart+buttons in the film; do NOT hero that market's title/photo.

Use in beats: phone beats (0.00, 4.50) play `01`/`02` large and readable inside
the phone, not as tiny inserts. Probability beats (1.50, 3.25) use `02` Up/Down
or `08` chart+buttons crop. Category list may swap in Predict / Perps / Combos /
Leaderboard to match the real product. App icon = blue tile, white mark
(`assets/icon-blue.svg`), confirmed against JT's home-screen icon.

### Desktop recording material (supplied by JT via Drive, Dec 17, 2026)
Raw recording: 168.1s, 2560×1360/60fps, Polymarket desktop (polymarket.us).
Raw file is NOT in this repo (it opens on a ChatGPT tab — excluded entirely).
Cleaned clips/stills `09`–`16` in `assets/app-clips/` + `assets/app-stills/`
(crop 2560×1134 from y=140 scaled to 1920×850: browser chrome/address bar and
taskbar removed; account avatar + notification bell masked white; Deposit
button kept; no username, balance or wallet visible; Amount fields read $0).

- `09-desktop-live` — Live markets list + trade panel
- `10-desktop-crypto` — Crypto: BTC Up or Down 1h/5m cards, Up 59% / Down 42%
- `11-desktop-commodities` — Commodities, CRYPTO & COMMODITIES banner, Gold/Silver
- `12-desktop-politics` — Politics event cards
- `13-desktop-weather` — Weather markets
- `14-desktop-culture` — Culture markets
- `15-desktop-market-chart` — Australia vs. New Zealand chart + TRADE ON EVERYTHING app banner
- `16-desktop-gpu-chart` — GPUs pricier by June '27 chart

Use in beats: desktop clips are the wide/product-surface option — category
beats (Politics/Weather/Culture/Crypto/Commodities) can cut to the matching
desktop page full-frame or in a browser frame; chart beats can use `15`/`16`
chart crops. Do NOT hero the "Verify your identity" card in `15`/`16` — crop
to chart + TRADE ON EVERYTHING banner. Real market titles/percentages in these
clips are captured UI, not claims — keep them as texture, never as the locked
YES 65¢/NO 35¢ probability motif.

## CORRECTION — true reference beat map (Dec 17, 2026, frame-verified)
Earlier breakdown/beat map in this file was wrong (invented phone-splash
opening, pill row, probability card; wrong order). The CORRECTION section in
ASTRA-START-HERE.md governs: mark-on-gradient → crosshair → black word row →
white grid → blue list → white grid → list → icon trio → black word row →
phone (first at 2.25) → crosshair → huge cropped type (3.00) → chat pill →
skyline → mark gradient → phone splash (4.50) → icon spec → list hold →
black glowing mark. Small precise elements, huge negative space.

## CORRECTION 2 (Dec 17, 2026 — governs over CORRECTION 1)
Exact quarter-second sequence: phone splash 0.00 → huge filled type 0.25 →
pill row 0.50 → grid 0.75 → light category list 1.00 → crosshair 1.25 →
list 1.50 → icon trio 1.75 → black word row 2.00 → pill row 2.25 → huge
phone markets 2.50 → crosshair 2.75 → huge type 3.00 → chat pill 3.25–3.50 →
photographic aerial skyline 3.75 → gradient mark 4.00–4.25 → phone splash
4.50 → icon spec 4.75–5.00 → list hold 5.25–5.75 → black small glowing mark
6.00–7.00. Rich gradients, light list, small logo, huge cropped phone,
photographic building, hard cuts. Full spec: ASTRA-START-HERE.md CORRECTION 2.
