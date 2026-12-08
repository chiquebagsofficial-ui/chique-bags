export interface Reel {
  id: string;
  /** The video file (already compressed small and silent before it was uploaded, so it is served as it is). */
  video: string;
  /** A still frame shown until the video plays. */
  poster: string;
  /** The reel on Instagram: opened when the video is clicked. */
  url: string;
  label: string;
}


/** The reels shown at the bottom of the homepage. To change them, edit this list. */
export const REELS: Reel[] = [
  {
    id: "reel001",
    video: "https://res.cloudinary.com/kfpvurcg/video/upload/v1796727195/chique-bags/reels/reel001.mp4",
    poster: "https://res.cloudinary.com/kfpvurcg/image/upload/v1796727196/chique-bags/reels/reel001-poster.jpg",
    url: "https://www.instagram.com/reel/DdEtroqhCGx/",
    label: "Chique Bags reel 1",
  },
  {
    id: "reel002",
    video: "https://res.cloudinary.com/kfpvurcg/video/upload/v1796727198/chique-bags/reels/reel002.mp4",
    poster: "https://res.cloudinary.com/kfpvurcg/image/upload/v1796727199/chique-bags/reels/reel002-poster.jpg",
    url: "https://www.instagram.com/reel/DfP2pmgB0tD/",
    label: "Chique Bags reel 2",
  },
  {
    id: "reel003",
    video: "https://res.cloudinary.com/kfpvurcg/video/upload/v1796727200/chique-bags/reels/reel003.mp4",
    poster: "https://res.cloudinary.com/kfpvurcg/image/upload/v1796727201/chique-bags/reels/reel003-poster.jpg",
    url: "https://www.instagram.com/reel/DfPQCV3Pqvk/",
    label: "Chique Bags reel 3",
  },
];
