# HireAI by Rooman — Cinematic Asset Manifest

All brand marks, fonts, and photorealistic human assets live under `public/`.
During initial assembly, the built-in image generation service (`image-generator`) returned `RESOURCE_EXHAUSTED` (HTTP 429 quota exhausted), and no local AI video generation engine is present. In accordance with production transparency guidelines:

- **No cartoon characters, grey profile placeholders, initials avatars, or low-poly human stand-ins are used.**
- Photorealistic studio human photography (`recruiter-waist-clean.png`, processed from supplied `public/people/recruiter-stand.png`) and 11 unique photorealistic adult portraits (`public/people/*.jpg`) are used throughout the experience.
- The **Signature Laptop Dive** and **8-Chapter Camera Rig** execute continuously at 60 fps via real-time synchronized CSS 3D perspective + Three.js studio lighting & brushed aluminum chassis rendering, paired with live interactive HTML HireAI interfaces inside the laptop display.
- Dedicated pre-rendered external generation prompts are documented below so production studio shoots or AI video/image renders can drop directly into these exact slots with zero code refactoring.

---

## Asset 01 — Hero Studio Plate (`public/cinema/hero-studio-base.png`)

- **Current implementation**: Layered live composition combining `public/cinema/recruiter-waist-clean.png` (cleaned alpha cutout of Indian HR professional), Rooman Navy (`#272B69`) → Charcoal (`#1A1C1E`) radial cyclorama lighting with `#F49426` warm key rim light, minimalist left architectural desk composition, oversized behind-subject `HIREAI` Mona Sans 800 typography, and real-time 3D brushed silver laptop held in her hands.
- **Target External Generation Prompt (16:9, 3840×2160)**:
  > Photorealistic commercial studio photograph, 16:9 widescreen, 50mm portrait lens. An Indian female HR executive, age 30, wearing a tailored charcoal blazer over a cream silk blouse, neat dark bun, natural skin texture, warm composed expression. Positioned center-right holding an open sleek brushed-silver aluminum laptop at waist-to-chest height with both hands in three-quarter view. On the bottom left: a clean minimalist light-grey glass desk, black ergonomic leather chair, cream document folders, and white ceramic mug. Background: seamless deep Rooman Navy (#272B69) into Charcoal (#1A1C1E) cyclorama wall with subtle warm orange (#F49426) studio rim light and generous uncluttered negative space in the upper wall behind her shoulders. Zero text, zero logos.

## Asset 02 — Character Cutout (`public/cinema/recruiter-waist-clean.png`)

- **Status**: **LIVE** (`350×696` RGBA, extracted and defringed via OpenCV morphological hole-closing and 1 px alpha feathering from supplied `public/people/recruiter-stand.png`, with stray tablet edge removed so the 3D silver laptop rests cleanly in her outstretched palms).

## Asset 03 — Laptop End Frame (`public/cinema/laptop-front-frame.png`)

- **Current implementation**: High-detail brushed aluminum MacBook-style bezel & base notch (`16:10` active HTML viewport inside crisp matte `#0A0B0D` bezel, aluminum hinge reflection, webcam sensor dot, studio floor reflection) synchronized continuously to the Hero dive camera.
- **Target External Generation Prompt (16:9, 3840×2160)**:
  > Straight-on eye-level commercial hardware photograph of a sleek brushed silver aluminum laptop open to 95 degrees, centered against a dark Rooman Navy (#272B69) and Charcoal (#1A1C1E) radial gradient studio backdrop with subtle floor reflection. Screen fills ~75% of frame with pure uniform flat pitch black (#000000) inner display panel and sharp corner geometry for live HTML compositing.

## Asset 04 — Signature Laptop Dive Transition (`public/cinema/laptop-dive.mp4`)

- **Current implementation**: Scroll-synchronized 3D perspective & zoom transition (reversible bidirectional scroll + `See How It Works` trigger + `Skip Animation` control) rotating the silver laptop smoothly from 3/4 handheld presentation into centered `0°` screen-filling focus without black cuts or duplicated laptops.
- **Target Pre-rendered Video Generation Prompt (5 seconds, 24 fps, 1920×1080)**:
  > Smooth 5-second push-in camera move starting on Asset 01. The Indian female HR executive gently extends the open silver laptop forward while the camera glides smoothly along a curved dolly path toward the laptop. Motion blur sweeps past the desk and background wall as the silver laptop rotates smoothly to face straight-on at 0 degrees, filling 85% of the frame at second 5.0 matching Asset 03 frame-for-frame. Continuous lighting, hand anatomy, and brushed silver chassis throughout.

## Asset 05 — Interactive Candidate ID Card

- **Status**: **LIVE** (Bespoke frosted polycarbonate holder, woven Rooman Navy/Orange lanyard, brushed metallic swivel clip SVG, mouse-driven specular sheen & 3D tilt, pendulum drop physics, click-to-flip/expand profile modal showing Ananya Rao's details, dynamically syncing status from `Interview Scheduled` to `SHORTLISTED`).

## Asset 06 — Candidate Portraits & Interview Media

- **Status**: **STILLS LIVE / SPOKEN CLIPS PENDING EXTERNAL VIDEO GENERATION**:
  - Ananya Rao: `public/people/ananya-interview.jpg`, `public/people/ananya-speaking.jpg`
  - Karthik Menon: `public/people/karthik-interview.jpg`
  - Meera Nair: `public/people/meera.jpg`
  - Rahul Deshmukh: `public/people/rahul.jpg`
  - Extended pool: `public/people/cand-05.jpg` through `public/people/cand-10.jpg`
- **Target Talking-Head Video Generation Prompt (Ananya Rao, 12s, 1080p)**:
  > Match reference frame `public/people/ananya-interview.jpg` identically (same sunlit modern study room, olive-grey blazer, cream shirt, soft shelf lighting). Photorealistic 27-year-old Indian female data analyst speaking naturally to camera with subtle head nods, natural blinking, and synchronized speech lip movement: "I would first check whether the data is complete. Then I would compare sales across regions, products and channels to identify where the decline started."

## Asset 07 — Product Demonstrations (Chapters 01–08 & 12 Features)

- **Status**: **LIVE** (Interactive HTML HireAI interfaces inside the laptop display using verified capabilities and Rooman Design System tokens).
