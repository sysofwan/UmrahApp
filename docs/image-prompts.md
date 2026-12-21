# Image prompts

Prompts for replacing the app's SVG illustrations with generated artwork. They are written for
current image models (Gemini / Nano Banana, GPT Image, Imagen, Ideogram, Flux), which can render
short English labels well.

## Rules for every image

- **Labels: short English only, exactly as written in the prompt.** Use the plain spellings given
  (Safa, Hijr Ismail): models often drop or mangle diacritics like ṣ and ā.
- **Labels shrink with the picture.** On a phone, images are shown about 7× smaller than
  generated. Ask for **large, bold labels, few words**: text height about 1/20 of the image height.
  For hero pictures with captions (like `ihram`), it's better to leave the labels off; the app shows
  them as text under the picture.
- **No Arabic text at all**, and no pseudo-Arabic. Models invent script that looks like Qur'an
  verses but isn't. Kiswah bands and door panels should be abstract ornament.
- **People are small, faceless, modestly dressed figures**, or only hands and feet.
  Never depict a prophet.
- **One consistent style** across all images, so the app looks like one book.
- **Size:** generate at 1600 px wide or more. The app will serve WebP at about 1200 px, ≤150 KB
  each, because every image is cached for offline use.
- **Check every image before use:** spelling of each label, left/right, and the geometry notes
  under each prompt.

## Shared style (paste in front of every prompt)

> Soft modern editorial illustration, flat shapes with gentle gradient shading and a subtle paper
> grain. Calm, reverent, uncluttered. Limited palette: deep teal #0f3b3a, muted teal #0f766e,
> warm cream #f6f3ec, white marble, soft gold #c9a24a, charcoal black. Soft daylight, no harsh
> shadows. No Arabic or pseudo-Arabic script anywhere: all gold bands and panels are abstract
> geometric and floral ornament. No logos, no watermark, no border. Any people are small, faceless,
> simplified figures in modest dress. Any labels are in a clean, modern sans-serif font in dark
> teal, small and tidy, spelled exactly as given, with thin leader lines where needed.

Negative prompt (for models that take one):
`Arabic script, pseudo-Arabic, calligraphy, misspelled words, extra labels, watermark, logo, signature, faces, facial features, photorealistic people, distorted hands, extra fingers, cluttered background`

---

## 1. `kaaba`: welcome, seeing the Kaʿbah, ʿUmrah complete

**Aspect 16:10.** Hero image. **No labels.**

> The Kaʿbah in the Masjid al-Ḥarām seen from ground level at a three-quarter angle, standing on a
> wide white-marble courtyard. A black cloth cover (kiswah) with one wide horizontal gold band about
> two-thirds of the way up, plus a few smaller gold panels below it. All gold work is abstract
> geometric ornament, no script. On the left visible face, near its left end, a gold door raised
> about 2 metres above the floor, higher than a standing person's head, with plain black cloth below
> it and no steps. Set directly into the left corner of the Kaʿbah wall at chest height, a small dark
> oval stone in a silver frame (nothing standing on the floor in front of it). Around the right
> visible face, a low curved semicircular white-marble wall, with an open gap between each end of the
> wall and the Kaʿbah (no gate). Soft morning sky, the arched colonnades and minarets of the masjid
> faint in the background. Nearly empty, a few tiny faceless figures walking in the distance.

Check: door on the left face, closer to the left corner; the Black Stone is in that left corner, set into the wall; the curved Ḥijr wall is round the **other** face; no gate; no script.

## 2. `ihram`: wearing iḥrām

**Aspect 16:10.** Three figures side by side, faceless.

> Three simplified faceless figures standing side by side on a cream background, like a clothing
> guide. Left: a man in iḥrām, two plain white unstitched towelling cloths. One wrapped around the
> waist to below the knees, the other draped over both shoulders. Head uncovered. Plain sandals
> that leave the ankles and the top of the foot bare. Middle: the same man in iḍṭibāʿ, the upper
> cloth passed under the right arm and thrown over the left shoulder, so the right shoulder and arm
> are bare. Right: a woman in ordinary loose, modest everyday clothing in a muted colour with a
> headscarf, face and hands uncovered (no face veil, no gloves), ordinary shoes.
> Labels under each figure: "Men: two white sheets", "During tawaf: right shoulder bare",
> "Women: normal modest clothes".

Check: the **right** shoulder is bare in the middle figure; the men's heads are uncovered; the woman wears no niqāb and no gloves.

## 3. `miqat`: the five miqāt map

**Aspect 1:1.** Labelled map.

> A simplified, stylised map of the western Arabian Peninsula (Hijaz region), north at the top. The
> Red Sea along the left edge in soft teal, labelled "Red Sea". Land in warm cream with faint terrain
> shading, no roads or borders. A small gold cube marks "Makkah" slightly below the centre. A dashed
> ring around Makkah. Five teal pins, each labelled:
> "Dhul Hulayfah" far to the north, with a small grey dot "Madinah" next to it;
> "Al-Juhfah" to the north-west, near the coast;
> "Dhat Irq" to the north-east;
> "Qarn al-Manazil" to the east;
> "Yalamlam" to the south.
> A small grey dot on the coast west of Makkah labelled "Jeddah", inside the dashed ring.
> A small compass mark "N" pointing up.

Positions to check (north up, Makkah at the centre):

| Miqāt | Direction from Makkah | Approx. distance |
|---|---|---|
| Dhū al-Ḥulayfah (Abyār ʿAlī) | north, near Madinah | ~420 km (far the furthest) |
| al-Juḥfah (near Rābigh) | north-west, near the coast | ~185 km |
| Dhāt ʿIrq | north-east | ~95 km |
| Qarn al-Manāzil (as-Sayl al-Kabīr) | east | ~80 km |
| Yalamlam (as-Saʿdiyyah) | south | ~100 km |

Jeddah (~75 km west) is **inside** the miqāt boundary. Dhul Hulayfah must be clearly the farthest.

## 4. `door`: entering the masjid, right foot first

**Aspect 16:10.**

> The entrance of the Masjid al-Ḥarām: a tall white-marble archway with an ornate brass gate
> standing open, and a soft glow inside. In the foreground, close up and from the side, a pair of
> bare feet. The right foot steps over the threshold first; the left foot is still behind. Only the
> feet and ankles are visible, with the hem of a white cloth. Polished marble floor.
> Two small labels with leader lines: "Right foot first going in" pointing to the front foot,
> "Left foot first going out" pointing to the back foot.

Check: the foot crossing the threshold is the **right** foot (big toe on the inside edge). Mirror if swapped.

## 5. `mataf`: ṭawāf orientation diagram

**Aspect 1:1.** Labelled top-down diagram. This is the most important image to check.

> A clean top-down (bird's-eye) diagram of the Kaʿbah in the centre of a circular white-marble
> courtyard, north at the top. The Kaʿbah is a black square rotated 45°, so its four corners point
> north, east, south and west.
> A low white semicircular wall attached to the north-west face (between the north and west corners),
> labelled "Hijr Ismail (walk outside it)".
> A small gold door marked on the north-east face, near the east corner, labelled "Door".
> A small gold domed enclosure a short distance off the north-east face, labelled "Maqam Ibrahim".
> At the east corner, a small dark circle labelled "Black Stone".
> At the south corner, a small gold dot labelled "Yemeni Corner".
> From the Black Stone, a straight green dashed line running outward to the edge of the courtyard,
> ending at a small green light, labelled "Start and end line (green light)".
> A ring of teal arrows around the Kaʿbah going counter-clockwise (east → north → west → south →
> east), with the Kaʿbah always on the walker's left.
> A gold arc along the path from the Yemeni Corner to the Black Stone, labelled
> "Rabbana atina... from here to the Black Stone".
> Small caption at the bottom: "Kaaba on your LEFT".

Check: counter-clockwise when seen from above; Black Stone = **east** corner, Yemeni Corner = **south**; the Ḥijr is on the **north-west** face; the door and Maqām are on the **north-east** face, the door nearer the Black Stone; the gold arc runs south → east only.

## 6. `istilam`: three ways to greet the Black Stone

**Aspect 3:1.** Three panels in a row. Only hands; no faces.

> Three square panels side by side, same style. Each shows a corner of the Kaʿbah with a small dark
> oval stone set into the wall in a silver frame at chest height.
> Panel 1: the frame seen very close, as if leaning in to kiss it, no face shown, only the edge of a
> white cloth. Label: "1. Kiss it".
> Panel 2: a right hand resting flat on the stone. Label: "2. Touch it, kiss your hand".
> Panel 3: the stone small in the distance, a right hand raised in the foreground with the palm facing
> towards it. Label: "3. Point and say Allahu akbar".

Check: the hand is a **right** hand in panels 2 and 3.

## 7. `maqam`: two rakʿahs behind Maqām Ibrāhīm

**Aspect 16:10.**

> A single small faceless figure praying, standing upright facing away from the viewer, wearing white
> iḥrām with **both shoulders covered**. In front of him, the gold-and-glass domed enclosure of Maqām
> Ibrāhīm (a short, ornate brass cage with a small dome on a marble base). Beyond it, the Kaʿbah,
> with its raised gold door facing the viewer, so the Maqām is directly between the worshipper and
> the Kaʿbah. White-marble floor, soft light.
> Small labels with leader lines: "You", "Maqam Ibrahim", "Kaaba".

Check: front to back it's You → Maqām → Kaʿbah; the Kaʿbah face shown is the **door** face; both shoulders covered (iḍṭibāʿ is only during ṭawāf).

## 8. `zamzam`: drinking Zamzam

**Aspect 16:10.** **No labels.**

> A row of white insulated water coolers with silver push taps, standing against a white marble
> pillar inside the Masjid al-Ḥarām. Beside them, a stack of plain disposable cups. In the foreground,
> a hand holding a full cup of clear water. No writing on the coolers. Cool, clean light.

## 9. `sai`: saʿī route between Ṣafā and Marwah

**Aspect 2:1.** Labelled diagram, side view, simple.

> A clean, simplified horizontal diagram of a long straight marble corridor. At the left end, a low
> rocky hill under a small dome, labelled "Safa". At the right end, a similar hill labelled "Marwah".
> A short section of the corridor, from about a fifth to a third of the way from Safa, lit by a band of
> green lights on the ceiling, labelled "Green lights: men walk briskly".
> Above the corridor, seven thin arrows stacked in rows, alternating direction:
> "1" Safa → Marwah, "2" Marwah → Safa, "3" Safa → Marwah, "4" Marwah → Safa, "5" Safa → Marwah,
> "6" Marwah → Safa, "7" Safa → Marwah.
> Caption at the bottom: "Start at Safa, finish at Marwah: 7 laps".

Check: lap 1 starts at **Safa**; lap 7 ends at **Marwah** (odd laps go Safa → Marwah); the green section is short and **nearer Safa**.

## 10. `halq`: shaving or trimming

**Aspect 16:10.** Objects only. No heads or faces.

> A calm still life on a cream cloth, two halves. Left: a classic safety razor, a small pair of
> scissors and a folded white towel. Label: "Men: shave (best) or trim". Right: a woman's hand
> holding the end of a long dark lock of hair between two fingers, with small scissors cutting off
> just the tip, about the length of a fingertip. Label: "Women: trim a fingertip's length".

Check: the woman's cut is **only a fingertip's length**, not a haircut.

Edit for the men's half, if trimming must show too:

> Replace the left half with two small views of the back of a man's head, seen from behind, with
> no face: on the left, the whole head shaved smooth; on the right, the hair clipped short and even
> all over the head, with an electric hair clipper beside it. Keep the right half, the divider and
> the style exactly the same. No text.

## 11. `icon`: home-screen app icon

**Square 1:1, 1024×1024 or larger.** Don't paste the shared style block: an icon needs a flatter
style than the illustrations. Ask for no text at all.

> A flat, modern app icon, square, full bleed. A deep teal background (#0f3b3a) with a very soft
> radial glow, slightly lighter (#0f766e) behind the centre. In the centre, the Kaaba seen straight
> from the front: a plain black block, slightly taller than it is wide, with crisp edges and a very
> subtle cloth texture. Across the upper quarter of the block runs one plain, solid gold band
> (#c9a24a), with no writing or pattern. Near the left edge of the block there is a small, simple
> gold door, raised clearly off the ground: its bottom edge sits about a third of the way up the
> block. The block stands on a thin cream base line (#f6f3ec). Keep the whole Kaaba inside the
> middle 60% of the canvas, with even teal space around it. Bold, simple shapes that still read
> clearly at 29 pixels. No people, no minarets, no clock tower, no crescent, no stars, no shadows
> outside the block.
>
> Negative: text, letters, Arabic, calligraphy, pseudo-script, writing on the gold band, rounded
> corners, a border, a frame, transparency, 3D render, photorealism, a gradient on the black block,
> a gold rim around the icon.

Check: no writing on the band; the door is **raised** and on the **left**; the corners are square
(iOS and Android round them); the Kaʿbah sits well inside the centre, so Android's circle crop
doesn't clip it.

---

## Delivering the images

Save the files into `img/` with these names (any format), and I'll check them, crop them, convert
them to WebP, wire them in and add them to the offline cache:

`kaaba`, `ihram`, `miqat`, `door`, `mataf`, `istilam`, `maqam`, `zamzam`, `sai`, `halq`

If an image's labels come out wrong, the same prompt **without** the label lines still works; the
app can show the labels in the caption instead.
