/**
 * Gallery photos.
 *
 * EASIEST WAY: drop .jpg / .png / .webp files into  src/assets/gallery/
 * They appear in the gallery automatically, optimised and resized.
 * The file name becomes the caption ("olympiad-winners-2025.jpg" -> "Olympiad winners 2025").
 *
 * The list below holds photos that are still hosted on the old website.
 * Once the originals are saved into src/assets/gallery/, delete them from here.
 */

export type RemotePhoto = { src: string; alt: string };

export const remotePhotos: RemotePhoto[] = [
  {
    src: "https://trademojo.co/public/storage/gallery_image/202311170425251700195125bOLajbzPRl.jpg",
    alt: "Students with medals and their teachers",
  },
  {
    src: "https://trademojo.co/public/storage/gallery_image/202311170425511700195151BLcBVInq6p.jpg",
    alt: "Prize winners holding certificates",
  },
  {
    src: "https://trademojo.co/public/storage/gallery_image/202311031139221699011562sloyS4c3FP.jpeg",
    alt: "Olympiad winners at an RK event",
  },
  {
    src: "https://trademojo.co/public/storage/gallery_image/2023111704253817001951382CBhOibfpt.jpg",
    alt: "Students lined up with their certificates",
  },
  {
    src: "https://trademojo.co/public/storage/gallery_image/2023111704260217001951626fRo8ARv5q.jpg",
    alt: "Young students with certificates outside their school",
  },
];
