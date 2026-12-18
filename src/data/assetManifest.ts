export interface CinematicAssetSpec {
  id: string;
  name: string;
  status: "live" | "stills_live_video_pending" | "realtime_3d_composite";
  path: string;
  notes: string;
}

export const assetManifest: CinematicAssetSpec[] = [
  {
    id: "asset-01",
    name: "Hero Studio Plate & Backdrop Typography",
    status: "realtime_3d_composite",
    path: "/cinema/recruiter-waist-clean.png",
    notes:
      "Layered studio composition in Rooman Navy (#272B69) and Charcoal (#1A1C1E) with warm #F49426 key fill, desk silhouettes, HIREAI backdrop typography, and foreground photorealistic HR cutout.",
  },
  {
    id: "asset-02",
    name: "Character Cutout (Indian Female HR Executive)",
    status: "live",
    path: "/cinema/recruiter-waist-clean.png",
    notes: "Defringed high-contrast waist-up studio cutout derived from supplied photography.",
  },
  {
    id: "asset-03",
    name: "Centred Silver Laptop Frame",
    status: "realtime_3d_composite",
    path: "/features",
    notes: "Hardware-proportioned brushed aluminum frame housing interactive HTML product UI.",
  },
  {
    id: "asset-04",
    name: "5s Signature Laptop Dive Transition",
    status: "realtime_3d_composite",
    path: "/",
    notes:
      "Scroll-driven continuous 3D transform dive syncing handheld laptop directly into full-screen interactive UI; full pre-rendered MP4 generation prompt documented in ASSET-MANIFEST.md.",
  },
  {
    id: "asset-05",
    name: "Interactive Candidate ID Card (Ananya Rao)",
    status: "live",
    path: "/people/ananya-interview.jpg",
    notes: "Rooman lanyard + chrome clasp + tilt physics + 3D flip drawer + live shortlist sync.",
  },
  {
    id: "asset-06",
    name: "Candidate Portraits & Simulated Video Interviews",
    status: "stills_live_video_pending",
    path: "/people/ananya-speaking.jpg",
    notes:
      "11 unique photorealistic candidate portraits active; lip-synced MP4 speech prompts documented in ASSET-MANIFEST.md.",
  },
  {
    id: "asset-07",
    name: "HireAI Product Demonstrations",
    status: "live",
    path: "/features",
    notes: "Interactive HTML recruitment UIs across Chapters 01–08 and all 12 platform features.",
  },
];
