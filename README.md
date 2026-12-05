# Sajjad Haider: cinematic AI character portfolio

A scroll-scrubbed portfolio. One continuous film plays forward and backward with the scrollbar, pauses at
each section and triggers that section's effects: project cards fly out of the laptop, skill chips appear
during the walk, the résumé drops with the pull-down, and a frame draws itself during the wave.
Vanilla HTML/CSS/JS, no build step, no dependencies.

> **Film detail panels + previews (5 Dec 2026).** Each film moment shows full details again (`site/filmpanels.css`):
> About (title, story, stats, interests), Work (3 cards fly in from the laptop side), Skills (chips pop in), Résumé
> (light paper card drops in), Contact (frame draws around him). Animations start when the film arrives at a moment
> (`body[data-ch]`). Project cards (page + film) open a preview window with prev/next. Custom `site/404.html`.
> Minimal footer with brand-colour app icons. Fixed: an old upward shadow from the page darkened the film panels.
>
> **Guide theme + certificates (5 Dec 2026).** Theme exactly as the visual guide specifies (`site/guide.css`, loaded last):
> black, text #f5efe7, muted #a39b91, accent #ff9a4d, Anton headings, Inter body, warm glass panels.
> Certificates show real previews where the issuer publishes them (3 Google/Coursera, 2 Udemy, in
> `site/assets/certs/`) with Verify links; the rest show a designed card. Note: the Udemy ID that was listed for
> "Python Powerhouse: Gen AI" belonged to "Building AI Projects"; the Python Powerhouse ID is still needed.
> Contact appears once (section + nav button); the footer is slim. Fixed: first touch on phones froze the film,
> and the hidden certificate viewer blocked clicks. AI-upscaled film is live (22 MB desktop, 12 MB mobile).
>
> **Cleanup + AI upscale (4 Dec 2026).** No duplicates: the film shows only the name plus one short caption per
> moment; the pages hold the content once (About → Projects → Services → Experience → Skills → Credentials → Contact).
> Calmer, smaller type; one gentle fade-up animation. The film is AI-upscaled with Real-ESRGAN
> (`tools/realesrgan`, realesr-animevideov3 ×2, ~3.3 s/frame on Intel UHD) and encoded with `tools/encode_upscaled.sh`.
> Previous films are kept in `build/film_1440_prev.mp4` / `build/film_mobile_prev.mp4`.
>
> **Film = chapter player (4 Dec 2026).** After loading, the film plays its opening by itself (turn → name). Each
> wheel step / swipe / arrow key then plays smoothly to the next moment (real playback, sped up on long stretches,
> 2.4–4.3 s per chapter); scrolling up rewinds one chapter; after Contact the next step glides into the pages.
> Chapter dots on the right show where you are. The moments come from the holds in `config.js → film.timeline`.
>
> **Current (v4, 4 Dec 2026): scroll film on top + pro pages below.** The page opens with the v1 scroll film
> (`site/film.js` + `site/film.css`, generated from `archive/v1-scroll-film/` with every rule scoped under `.filmx`;
> timings still in `config.js → film`). After the wave, the v2/v3 sections slide over it. Final theme "Aurora" in `site/aurora.css` (loaded last):
> deep blue-black, indigo→cyan gradient accents, gradient-edged glass, cursor light on cards; contact app icons
> (GitHub, LinkedIn, WhatsApp, Email, Résumé) in the film panel, contact section and footer.
> Film re-encoded with `tools/encode_web.sh` (denoise → deband → lanczos upscale → CAS sharpen): 1440w desktop
> (24 MB), 960w mobile (12 MB), every frame a keyframe.
>
> **Status (v2, 4 Dec 2026): classic premium portfolio.** The scroll-scrubbed film concept was retired at your request;
> it is kept in `archive/v1-scroll-film/` (old index/style/app and the two 20 MB films).
> The film now appears only as short, graded, seamless loops in `site/media/loops/` (0.2–0.5 MB each):
> the hero (close-up), a "How I work" band (typing) and the contact section (wave). They play only when on screen.
> Sections: hero → statement (words light up on scroll) + counters → selected work (pinned horizontal gallery) →
> project index (filters, expandable rows, floating preview on hover) → film band → services (accordion) →
> experience → skills (two marquees + grouped list) → education, recognition, certifications → contact (form) → footer.
> Style (v3): Geist + Instrument Serif italic accents, lime accent (#c8f05a) on near-black, video shown black-and-white
> in rounded frames (hero card, "How I work" band, round contact portrait). Section order: hero → about → selected work →
> how I work → services → experience → all projects → skills → education & credentials → contact.
> All text still comes from `site/config.js`. **Not deployed.**

To re-cut the loops after changing the clips: rebuild `film_master.mp4` with `build_film.sh`, then re-run the loop
commands (ffmpeg trim → grade → forward+reverse concat) listed in the v2 notes at the bottom of this file.

## Contact form

`site/config.js` → `contact.formEndpoint` is set to FormSubmit (`https://formsubmit.co/ajax/<your email>`), which needs no account.
**One-time step:** the first real message triggers an "Activate Form" email to sajjadhaider1016@gmail.com. Click it,
and every message after that lands in your inbox (reply-to set to the visitor). Until it's activated, or if the
service is down, the form opens the visitor's email app, pre-filled. Set `formEndpoint: ""` for email-app only,
or paste a Formspree endpoint instead.

## Structure

```
my-portfolio/
├── clips/                    ← put clip1.mp4 … clip6.mp4 here (from Google Flow)
├── build_film.sh             ← joins + cleans the clips, writes the web films
├── build_film.bat            ← Windows launcher for the same script
├── film_master.mp4           ← created by build_film (not present yet)
├── PROMPTS_FOR_YOUR_FILM.md  ← start-image + six clip prompts, filled in for you
├── reference/                ← your reference photo (git-ignored)
├── tools/make_placeholder_film.py   ← renders the stand-in film (dev only)
└── site/                     ← deploy THIS folder
    ├── index.html  style.css  app.js
    ├── config.js             ← ALL your content + film timings
    ├── favicon.svg  robots.txt  sitemap.xml  vercel.json
    ├── assets/projects/      ← real screenshots / logos only
    └── media/  film.mp4  film_mobile.mp4  poster.jpg  (resume.pdf: add yours)
```

## Run locally

```powershell
npx serve site -l 4173
```

Open http://localhost:4173. Double-clicking `index.html` won't work: the browser blocks the film download from `file://`.

## Make the real film

1. Generate the clips with the prompts in `PROMPTS_FOR_YOUR_FILM.md` and save them as `clips/clip1.mp4` … `clip6.mp4`.
2. Run `build_film.bat`. Needs ffmpeg on PATH (`winget install ffmpeg`) or `set FFMPEG=C:\path\ffmpeg.exe`.
   - Stops with a list of what's missing if any clip is absent. It never builds a partial film.
   - Normalises every clip to 1920×1080, 24 fps, yuv420p and drops audio.
   - Applies a 0.25 s crossfade at each join, covers the Veo watermark with `delogo` (check `build/watermark_check/`,
     set `WM=x:y:w:h`), and pushes dark greys to black with `colorlevels` (black point 0.045).
   - Writes `film_master.mp4` (crf 17), then `site/media/film.mp4` (1280w, crf 27) and `film_mobile.mp4` (854w, crf 28),
     with every frame a keyframe (`-g 1`) and `+faststart`, plus `poster.jpg`.
   - Exports frames around every join (`build/joins/`) and one every 0.5 s (`build/timeline/`).
3. Re-time `site/config.js` → `film` from those frames (`timeline`, `windows`, `cues`, `shift`, `focus`, `anchors`)
   and set `placeholder: false`.

## Edit content

Everything personal is in `site/config.js`. An empty string hides a link. Things to fill in:

| Field | Now |
|---|---|
| `resume.pdf` | `""`: the button asks for the résumé by email. Add `site/media/resume.pdf` and set `pdf: "media/resume.pdf"`. |
| `work.more` → Lumora | `draft: true` (hidden). No information was found. Fill it in and set `draft: false`. |
| BZU AI Assistant `live` | empty: the Railway demo returned **404** on 3 Dec 2026. |
| InsightDocs `github` | empty: the repo is private. |
| `contact.portfolio`, `contact.other` | empty |
| `https://your-domain.vercel.app` | placeholder in `index.html`, `robots.txt`, `sitemap.xml`. Replace it after the first deploy. |

## Deploy (when you decide to; not done)

**Vercel:** push this folder to a GitHub repo → vercel.com → Add New → Project → pick the repo →
**Root Directory: `site`** → Deploy. `site/vercel.json` already sets cache headers for `/media/*` and `/assets/*`.
**Netlify Drop:** drag the `site` folder onto app.netlify.com/drop.

`.gitignore` keeps `clips/`, `build/`, `film_master.mp4` and `reference/` out of git. The web films in `site/media` are committed.

## How the engine works (`site/app.js`)

- A tall `#track` gives the page its scroll length. `film.timeline` maps scroll ranges to film time; `t: [x, x]` is a hold.
- Each animation frame: target = film time at the current scroll; playhead += (target − playhead) × 0.16
  (frame-rate independent). It seeks only if |video.currentTime − playhead| > 0.02 s **and** no seek is in flight.
  The loop sleeps when settled, so idle CPU is zero.
- Panels, cards, chips, the résumé drop and the frame are all functions of the *playhead*, so scrolling back
  reverses them exactly and nav clicks (which just scroll) can't desync.
- Loader: `fetch` with byte progress → blob URL → wait for `loadeddata` (15 s cap). If the full download takes
  longer than 15 s, it switches to streaming the file directly. The percentage never shows 100 % before the video is ready. Failure shows Retry / Continue without film.
- iOS: the first touch calls `play()` then `pause()` so seeking works.
- Desktop: the film fills the height, shifts sideways by `film.shift` (vw), and fades out at all four edges via `mask-image`.
  Portrait and ≤ 760 px: the film fills the height, keeps `film.focus` centred, panels sit at the bottom over a gradient,
  and `film_mobile.mp4` is used.
- `prefers-reduced-motion`: no lerp, no fly/blur transforms, opacity only.

## Test report (4 Dec 2026, real film, headless Edge)

| Check | Result |
|---|---|
| Nav to each hold lands on the right frame | ✅ home 7.0 · about 12.8 · work 28.4 · skills 37.8 · résumé 41.5 · contact 44.0 s |
| Contact hold shows the wave, frame drawn around him, clear of the panel | ✅ 1440×900 and 390×844 |
| Form: empty submit flags 3 fields; valid submit posts JSON and shows success | ✅ (request intercepted, nothing sent) |
| "Send a message" in the film's contact panel jumps to the form | ✅ |
| Console errors / horizontal overflow | ✅ none / none |

## Earlier test report (3 Dec 2026, against the placeholder film)

| Check | Result |
|---|---|
| Film loads via fetch + blob, loader % climbs, no false 100 % | ✅ ready in ≈1.0 s locally (10.7 MB) |
| Scroll down plays, scroll up rewinds (9 positions, both directions) | ✅ video time within 0.02 s of target |
| Seek guard under rapid scrolling | ✅ ≤ 1 seek per frame |
| Holds pause; each panel appears on its move | ✅ intro / about / work / skills / résumé / contact |
| Cards fly from the laptop (translate + rotateY + scale + blur, staggered) | ✅ checked mid-flight |
| Chips appear progressively during the walk | ✅ |
| Résumé drops in sync with the pull-down | ✅ |
| SVG frame draws around the character during the wave | ✅ desktop full body, mobile upper body |
| Nav buttons, active state, deep links (`/#work`), hash changes | ✅ (hash-change bug found and fixed) |
| 1440×900, 1920×1080, 768×1024, 390-class (375×812), 360×800 | ✅ no horizontal overflow; face clear of panels on mobile |
| Console errors | ✅ none on current loads |
| `build_film.sh` with 6 synthetic clips (mixed 24/30 fps, 1080p/720p, with audio) | ✅ 16.75 s output = 6×3 − 5×0.25 |
| `build_film.sh` with clips missing | ✅ stops and lists the missing files |

**Not verified:** the real film (doesn't exist yet), a physical iPhone or Android, and Vercel hosting.
Timings and anchors **must** be re-tuned once the real film exists.


## v2 loop commands (reference)

Each loop is cut from `film_master.mp4`, graded with the same `GRADE` filter as `build_film.sh`, then played forward and
backward so it repeats without a jump: hero 10.2–13.4 s (1280w and 720w), work 26.0–31.0 s, stand 37.0–38.4 s (spare),
wave 43.35–44.75 s. Filter graph: `[0:v]GRADE,scale=W:-2,unsharp,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1:a=0`.
