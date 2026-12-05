"""
DEVELOPMENT PLACEHOLDER FILM
============================
Renders a 46-second stand-in for the real six-clip Veo film so the website's
scroll engine, holds and section timings can be built and tested before the
real clips exist. It is NOT the portfolio film: a stylised rim-lit figure acts
out the six moves on the timings from the visual guide, and every frame carries
a "PLACEHOLDER" label.

When clips/clip1..6.mp4 exist, run build_film.sh instead. It overwrites
site/media/film.mp4, film_mobile.mp4 and poster.jpg with the real film.

Usage:  python tools/make_placeholder_film.py <path-to-ffmpeg>
Needs:  Pillow (pip install pillow)
"""
import math, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops

W, H, FPS, DUR = 1280, 720, 24, 46.0
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MEDIA = os.path.join(ROOT, "site", "media")
BUILD = os.path.join(ROOT, "build")

AMBER = (255, 154, 77)
NAVY, NAVY2 = (31, 43, 77), (24, 33, 60)
SHIRT, TIE, SKIN, HAIR, SHOE = (205, 222, 238), (176, 36, 56), (214, 168, 136), (26, 20, 16), (14, 14, 16)
WHITE, SILVER = (236, 233, 228), (180, 184, 190)

def clamp(x, a=0.0, b=1.0): return max(a, min(b, x))
def ease(x): x = clamp(x); return x * x * (3 - 2 * x)
def seg(t, a, b): return ease((t - a) / (b - a))
def lerp(a, b, x): return a + (b - a) * x
def lerp2(p, q, x): return (lerp(p[0], q[0], x), lerp(p[1], q[1], x))

# Arm poses: (elbow, hand) relative to the shoulder, x positive = outward
ARM = {
    "hang": ((0.025, 0.17), (0.03, 0.33)),
    "lap":  ((0.035, 0.15), (-0.05, 0.25)),
    "type": ((0.05, 0.13), (-0.02, 0.19)),
    "up":   ((0.07, -0.15), (0.035, -0.31)),
    "pull": ((0.13, 0.15), (0.06, 0.07)),
    "wave": ((0.13, 0.02), (0.14, -0.16)),
}
def arm_mix(*pairs):
    """pairs of (pose, weight) → blended (elbow, hand)"""
    e = [0, 0]; h = [0, 0]; tw = sum(w for _, w in pairs) or 1
    for p, w in pairs:
        pe, ph = ARM[p]
        e[0] += pe[0] * w / tw; e[1] += pe[1] * w / tw
        h[0] += ph[0] * w / tw; h[1] += ph[1] * w / tw
    return tuple(e), tuple(h)

CLIPS = [(0, 7.6, "CLIP 1 · INTRO — turns to the camera"),
         (7.6, 14.6, "CLIP 2 · ABOUT — two steps to a close-up"),
         (14.6, 21.6, "CLIP 3 · TRANSITION — camera pulls back, sits"),
         (21.6, 30.0, "CLIP 4 · WORK — desk slides in, types"),
         (30.0, 37.5, "CLIP 5 · SKILLS — stands, walks left"),
         (37.5, 46.0, "CLIP 6 · RÉSUMÉ + CONTACT — pulls down, waves")]

def state(t):
    s = {}
    # camera zoom: 1 = wide full body; 2.3 = close-up
    z = 1.0
    z = lerp(z, 2.3, seg(t, 7.8, 13.2))
    z = lerp(z, 0.96, seg(t, 14.8, 19.6))
    s["z"] = z
    s["facing"] = seg(t, 1.5, 6.0)
    # world x of the character (0 = centre); clip 3 small step back is a tiny x/zoom change
    x = 0.0
    walk = seg(t, 31.0, 36.8)
    x = lerp(x, -0.46, walk)
    s["x"] = x
    s["walking"] = 1.0 if 31.0 < t < 36.8 else 0.0
    s["phase"] = (t - 31.0) * 2.0 * math.pi * 0.85
    s["bob"] = 0.008 * math.sin((t - 7.8) * 2 * math.pi * 0.7) if 7.8 < t < 13.0 else 0.0
    s["sit"] = seg(t, 17.6, 20.0) * (1 - seg(t, 30.0, 31.2))
    s["cross"] = seg(t, 20.0, 21.4) * (1 - seg(t, 23.6, 24.4))
    s["lean"] = seg(t, 24.2, 24.9) * (1 - seg(t, 29.8, 30.4))
    s["chair"] = seg(t, 15.4, 16.6)
    s["desk"] = seg(t, 21.8, 23.8)          # 0 = off-screen right, 1 = in place
    s["typing"] = 1.0 if 24.9 < t < 29.8 else 0.0
    s["smile"] = clamp(seg(t, 6.0, 6.8) + 0.0)
    s["nod"] = 0.014 * math.sin((t - 13.4) * math.pi * 2) if 13.4 < t < 14.4 else 0.0
    # profile while walking or turning
    turn_w = max(0.38, abs(math.cos(math.pi * s["facing"])))
    s["wf"] = lerp(turn_w, 0.42, seg(t, 30.8, 31.4) * (1 - seg(t, 36.4, 37.0)))
    # arms
    sitw = s["sit"]
    up = seg(t, 37.6, 39.2) * (1 - seg(t, 40.3, 41.4))
    pull = seg(t, 40.3, 41.4) * (1 - seg(t, 42.3, 43.3))
    wave = seg(t, 43.4, 44.0)
    base = [("hang", 1 - sitw), ("lap", sitw * (1 - s["lean"])), ("type", sitw * s["lean"])]
    L = arm_mix(*base, ("up", up * 3), ("pull", pull * 3))
    R = arm_mix(*base, ("up", up * 3), ("pull", pull * 3), ("wave", wave * 6))
    if s["typing"]:
        j = 0.012 * math.sin(t * 31); k = 0.012 * math.sin(t * 27 + 1)
        L = (L[0], (L[1][0], L[1][1] + j)); R = (R[0], (R[1][0], R[1][1] + k))
    if wave > 0:
        sw = 0.05 * math.sin((t - 43.4) * 2 * math.pi * 1.6) * wave
        R = (R[0], (R[1][0] + sw, R[1][1]))
    if s["walking"]:
        sw = 0.04 * math.sin(s["phase"])
        L = (L[0], (L[1][0] + sw, L[1][1])); R = (R[0], (R[1][0] - sw, R[1][1]))
    s["armL"], s["armR"] = L, R
    return s

def make_spot():
    g = Image.new("L", (W * 2, H * 2), 0)
    d = ImageDraw.Draw(g)
    for i in range(60, 0, -1):
        r = i / 60
        d.ellipse((W - 400 * r, -380 * r, W + 400 * r, 1400 * r), fill=int(52 * (1 - r) ** 2.0))
    return g.filter(ImageFilter.GaussianBlur(30))

def main():
    ffmpeg = sys.argv[1] if len(sys.argv) > 1 else "ffmpeg"
    os.makedirs(MEDIA, exist_ok=True); os.makedirs(BUILD, exist_ok=True)
    try:
        font = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 15)
        fontb = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 15)
    except OSError:
        font = fontb = ImageFont.load_default()
    spot = make_spot()
    master = os.path.join(BUILD, "placeholder_master.mp4")
    enc = subprocess.Popen([ffmpeg, "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24",
                            "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset",
                            "medium", "-crf", "16", "-pix_fmt", "yuv420p", master], stdin=subprocess.PIPE)
    n = int(DUR * FPS)
    for f in range(n):
        t = f / FPS
        enc.stdin.write(render(t, state(t), spot, font, fontb).tobytes())
        if f % 96 == 0: print(f"  frame {f}/{n}", flush=True)
    enc.stdin.close(); enc.wait()
    web = lambda w, crf, out: subprocess.check_call([ffmpeg, "-loglevel", "error", "-y", "-i", master, "-an",
        "-vf", f"scale={w}:-2:flags=lanczos,format=yuv420p", "-c:v", "libx264", "-preset", "slow", "-crf", str(crf),
        "-g", "1", "-keyint_min", "1", "-sc_threshold", "0", "-movflags", "+faststart", os.path.join(MEDIA, out)])
    web(1280, 27, "film.mp4"); web(854, 28, "film_mobile.mp4")
    subprocess.check_call([ffmpeg, "-loglevel", "error", "-y", "-i", master, "-frames:v", "1", "-q:v", "3",
                           os.path.join(MEDIA, "poster.jpg")])
    print("placeholder film written to site/media/")

def render(t, s, spot, font, fontb):
    z = s["z"]; k = 500 * z; floor = 650 + (z - 1) * 492
    cx = 640 + s["x"] * k
    img = Image.new("RGB", (W, H), (0, 0, 0))
    # overhead spotlight follows the character
    sx = int(cx - W); img.paste((255, 170, 110), (0, 0), spot.crop((-sx, 0, -sx + W, H)).point(lambda v: v))
    d = ImageDraw.Draw(img, "RGBA")
    # floor glow
    fy = floor
    d.ellipse((cx - 0.5 * k, fy - 0.05 * k, cx + 0.5 * k, fy + 0.05 * k), fill=(255, 150, 80, 22))

    def P(u, v, wf=1.0, base_x=None):
        return ((base_x if base_x is not None else cx) + u * k * wf, fy + v * k)

    # ---- chair (behind) ----
    if s["chair"] > 0:
        a = int(255 * s["chair"])
        chx = 640  # chair stays where she sat (world 0)
        sp = lambda u, v: (chx + u * k, fy + v * k)
        col = (*WHITE, a)
        d.polygon([sp(-0.17, -0.30), sp(0.17, -0.30), sp(0.15, -0.25), sp(-0.15, -0.25)], fill=col)
        d.rounded_rectangle([sp(-0.15, -0.62), sp(0.15, -0.33)], radius=int(0.06 * k), fill=(*WHITE, int(a * 0.9)))
        for u in (-0.12, 0.12):
            d.line([sp(u, -0.25), sp(u * 1.25, 0)], fill=(150, 110, 80, a), width=max(2, int(0.014 * k)))

    # ---- figure on its own layer, for the rim light ----
    fig = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    m = Image.new("L", (W, H), 0)
    fd = ImageDraw.Draw(fig); md = ImageDraw.Draw(m)
    wf = s["wf"]; sit = s["sit"]; cross = s["cross"]; lean = s["lean"]
    hipY = lerp(-0.48, -0.30, sit); dy = hipY + 0.48 + 0.03 * lean + s["bob"]
    def U(u, v): return P(u, v + dy, wf)

    def line(pts, col, w):
        fd.line(pts, fill=col, width=w, joint="curve"); md.line(pts, fill=255, width=w, joint="curve")
        for p in (pts[0], pts[-1]):
            r = w / 2; fd.ellipse((p[0]-r, p[1]-r, p[0]+r, p[1]+r), fill=col); md.ellipse((p[0]-r, p[1]-r, p[0]+r, p[1]+r), fill=255)
    def poly(pts, col):
        fd.polygon(pts, fill=col); md.polygon(pts, fill=255)
    def ell(c, rx, ry, col, mask=True):
        box = (c[0]-rx, c[1]-ry, c[0]+rx, c[1]+ry); fd.ellipse(box, fill=col)
        if mask: md.ellipse(box, fill=255)

    lw = max(3, int(0.072 * k))
    # legs
    for side in (-1, 1):
        stride = 0.07 * math.sin(s["phase"] + (0 if side < 0 else math.pi)) * s["walking"]
        hip = P(side * 0.065, hipY + s["bob"], wf)
        kn = lerp2((side * 0.07, -0.25), (side * 0.09, -0.31), sit)
        ft = lerp2((side * 0.075, 0.0), (side * 0.11, 0.0), sit)
        if side < 0 and cross > 0:          # her right leg crosses over
            kn = lerp2(kn, (-0.0, -0.37), cross); ft = lerp2(ft, (-0.15, -0.12), cross)
        knee = (cx + kn[0] * k * wf + stride * k * 0.6, fy + kn[1] * k)
        foot = (cx + ft[0] * k * wf + stride * k, fy + ft[1] * k)
        line([hip, knee, foot], NAVY2, lw)
        ell((foot[0] + 0.015 * k * (1 if s["facing"] > 0.5 else -1), foot[1] - 0.008 * k), 0.045 * k * max(wf, 0.6), 0.022 * k, SHOE)
    # torso
    poly([U(-0.135, -0.815), U(0.135, -0.815), U(0.11, -0.44), U(-0.11, -0.44)], NAVY)
    f = s["facing"]
    if f > 0.55:
        a = int(255 * clamp((f - 0.55) / 0.3))
        fd.polygon([U(-0.045, -0.825), U(0.045, -0.825), U(0, -0.62)], fill=(*SHIRT, a))
        fd.polygon([U(-0.012, -0.80), U(0.012, -0.80), U(0.018, -0.64), U(0, -0.61), U(-0.018, -0.64)], fill=(*TIE, a))
    # neck + head
    nod = s["nod"]
    poly([U(-0.025, -0.86 + nod), U(0.025, -0.86 + nod), U(0.03, -0.81), U(-0.03, -0.81)], SKIN)
    hc = U(0, -0.915 + nod)
    ell(hc, 0.058 * k * max(wf, 0.75), 0.07 * k, SKIN)
    if f < 0.5:
        ell(hc, 0.06 * k * max(wf, 0.75), 0.073 * k, HAIR)
    else:
        a = int(255 * clamp((f - 0.5) / 0.3))
        # hair cap + quiff
        fd.chord((hc[0]-0.062*k*max(wf,.75), hc[1]-0.082*k, hc[0]+0.062*k*max(wf,.75), hc[1]+0.03*k), 180, 360, fill=HAIR)
        # beard
        fd.chord((hc[0]-0.05*k, hc[1]-0.02*k, hc[0]+0.05*k, hc[1]+0.072*k), 0, 180, fill=(40, 28, 22, int(a*0.75)))
        # eyes
        for e in (-1, 1):
            ex, ey = hc[0] + e * 0.022 * k * wf, hc[1] - 0.008 * k
            fd.ellipse((ex-0.006*k, ey-0.004*k, ex+0.006*k, ey+0.004*k), fill=(20, 14, 10, a))
        if s["smile"] > 0:
            fd.arc((hc[0]-0.018*k, hc[1]+0.012*k, hc[0]+0.018*k, hc[1]+0.036*k), 20, 160,
                   fill=(250, 235, 225, int(a * s["smile"])), width=max(1, int(0.004 * k)))
    # arms
    aw = max(3, int(0.056 * k))
    for side, (el, hd) in ((-1, s["armR"]), (1, s["armL"])):  # her right arm is screen-left
        sh = (-0.13 * (1 if side < 0 else -1), -0.79)
        sh = (side * 0.13, -0.79)
        e = (sh[0] + side * el[0], sh[1] + el[1]); h = (sh[0] + side * hd[0], sh[1] + hd[1])
        line([U(*sh), U(*e), U(*h)], NAVY, aw)
        ell(U(*h), 0.026 * k, 0.03 * k, SKIN)

    # rim light: soft glow behind + thin bright edge on top
    glow = m.filter(ImageFilter.GaussianBlur(max(4, int(0.02 * k))))
    img.paste(AMBER, (0, 0), glow.point(lambda v: int(v * 0.8)))
    img.paste(fig, (0, 0), fig)
    edge = ImageChops.subtract(m, m.filter(ImageFilter.MinFilter(5)))
    img.paste((255, 196, 140), (0, 0), edge.point(lambda v: int(v * 0.55)))
    d = ImageDraw.Draw(img, "RGBA")

    # ---- desk + laptop (in front) ----
    if s["desk"] > 0:
        dk = 480.0; dfy = 650 + (0.96 - 1) * 492
        off = (1 - s["desk"]) * 900
        dx = 640 + 0.06 * dk + off
        DP = lambda u, v: (dx + u * dk, dfy + v * dk)
        d.polygon([DP(-0.42, -0.42), DP(0.42, -0.42), DP(0.44, -0.385), DP(-0.44, -0.385)], fill=WHITE)
        for u in (-0.40, 0.40):
            d.rectangle([DP(u - 0.012, -0.385), DP(u + 0.012, 0)], fill=(210, 206, 200))
        # laptop: base + open lid facing her (we see its back)
        d.polygon([DP(-0.16, -0.425), DP(0.10, -0.425), DP(0.12, -0.44), DP(-0.14, -0.44)], fill=SILVER)
        d.polygon([DP(-0.15, -0.44), DP(0.11, -0.44), DP(0.10, -0.555), DP(-0.14, -0.555)], fill=(196, 200, 206))
        d.ellipse([DP(-0.03, -0.51), DP(0.0, -0.485)], fill=(225, 228, 232))

    # ---- placeholder label ----
    label = next(c[2] for c in CLIPS if c[0] <= t < c[1] or c is CLIPS[-1])
    d.rectangle((24, H - 64, 640, H - 18), fill=(0, 0, 0, 150))
    d.text((36, H - 58), "DEVELOPMENT PLACEHOLDER FILM — replace with clips 1–6", font=fontb, fill=(255, 154, 77, 230))
    d.text((36, H - 38), f"{label}   ·   t = {t:5.2f} s", font=font, fill=(200, 192, 182, 220))
    return img

if __name__ == "__main__":
    main()
