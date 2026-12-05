# Your film: prompts that keep YOUR face

**Why the face changed:** the start image showed only your back, so Veo had to invent a face when you turned.
**The fix:** make an *end frame* for every clip from your real photo first (images are free in Flow), then
generate each clip in **Frames** mode with **both a Start and an End frame**. Veo then has to land on your
real face, so it can't drift.

Your photo: `reference/sajjad_reference.jpg` (in Flow it's "formal photo.jpg").

---

## PART A — Make 7 still frames (Flow → Image · Nano Banana · 16:9 · 0 credits)

For every image: add **formal photo.jpg** as an ingredient (+ button). For B1–B6 also add the
**previous frame** as a second ingredient so the studio, outfit and framing stay identical.
Generate x4 and keep the one whose face looks most like you.

**Paste this STYLE line at the end of every image prompt:**
```
Same man as the reference photo: identical face, eyes, nose, beard, moustache and hairstyle. Navy blue two-piece suit, light blue shirt, burgundy-red tie, small silver lapel pin, black leather shoes. Pure black empty studio, strong warm amber rim light outlining hair, shoulders and body, soft overhead spotlight. No walls, no lamps, no floor texture. Photorealistic, cinematic, 16:9.
```

| Frame | Prompt (then add the STYLE line) |
|---|---|
| **A0 — start** | Full body, standing in the exact centre of the frame with his BACK to the camera, arms relaxed, head to shoes visible. *(You already have this: start image #4.)* |
| **B1 — end of clip 1** | Full body, standing in the exact centre of the frame, facing the camera, looking into the lens with a confident natural smile, arms relaxed, head to shoes visible. Same distance and framing as the second ingredient image. |
| **B2 — end of clip 2** | Close-up from the waist up, centred, facing the camera, warm smile, looking into the lens. |
| **B3 — end of clip 3** | Wide full-body shot, sitting on a simple modern white chair in the centre of the frame, legs crossed, hands resting on his knee, smiling at the camera. |
| **B4 — end of clip 4** | Wide full-body shot, sitting on the same white chair behind a sleek white desk with an open silver laptop, leaning forward, both hands on the keyboard typing, small focused smile. Desk centred in the frame. |
| **B5 — end of clip 5** | Wide full-body shot, standing on the LEFT third of the frame, facing the camera and smiling, head to shoes visible. The white desk, silver laptop and white chair stay in the centre-right of the frame. |
| **B6 — end of clip 6** | Same wide shot as B5. He stands on the left third, smiling, gently waving hello with his right hand raised at shoulder height. Desk, laptop and chair unchanged. |

---

## PART B — Make the 6 clips (Flow → Video · Frames · Veo 3.1 Lite · 720p · x1 · 10 credits each)

In the prompt box click **Start** and pick the start frame, click **End** and pick the end frame,
then paste **BASE + ACTION**.

**BASE (paste first, every clip):**
```
One single continuous camera shot with no cuts, no dissolves and no transitions. The same man from the first and last frames: his face, beard, hair and navy suit with red tie stay exactly identical throughout. Only one person in the frame. Pure black empty studio, strong warm amber rim light, soft overhead spotlight, background completely black. Natural soft edges, no glowing halo. Hands stay inside the frame. No music, no dialogue.
```

| Clip | Start | End | ACTION (after the BASE) |
|---|---|---|---|
| **1** | A0 | B1 | He stands with his back to the camera, then slowly turns around to face the camera, looks into the lens and gives a confident, natural smile. Static camera, full body framing. |
| **2** | B1 | B2 | He takes two slow, confident steps toward the camera, stops, looks into the lens, smiles and gives a slight nod. Static camera. |
| **3** | B2 | B3 | Starting from the close-up, the camera slowly pulls back in one continuous move to a wide full-body shot. He stays facing the camera, takes one small step backward and sits down on a simple modern white chair behind him, crosses his legs and smiles. |
| **4** | B3 | B4 | Static wide camera. A sleek white desk with an open silver laptop slides in smoothly from the right side of the frame and stops in front of him. He uncrosses his legs, leans forward, pulls the laptop closer and starts typing with a small smile. |
| **5** | B4 | B5 | Static wide camera. He stops typing, stands up, steps out from behind the desk to the left and walks slowly to the left third of the frame, stops fully visible from head to toe and smiles at the camera. The desk, laptop and chair stay where they are. |
| **6** | B5 | B6 | Static camera. He raises both hands above his head, grabs something invisible and smoothly pulls it down to chest height like pulling down a screen, holds that pose for a moment, then lowers his hands, smiles and gently waves hello with his right hand. |

**Credits:** you have 40 left today, enough for clips 1–4. Do clips 5–6 after the daily refresh (11:19 PM).

**If the face still drifts:** switch that clip to **Omni 1.2 Flash** (Flow says it has better character
consistency), or regenerate the end frame until it clearly looks like you. The end frame is what pins the face.

**Download** each clip and save it as `clips/clip1.mp4` … `clips/clip6.mp4` (lowercase, no spaces).
Then tell me, and I'll build the film and re-time the website to your real movements.
