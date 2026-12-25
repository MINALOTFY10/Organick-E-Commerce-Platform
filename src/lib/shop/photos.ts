/**
 * Free photos: where they come from and how we ask for a part of one.
 * Unsplash licence: free to use, no credit needed (https://unsplash.com/license).
 */

/** A box cut from the full photo, in the photo's own pixels. */
interface Cut { x: number; y: number; width: number; height: number }

export interface FreePhoto {
  id: string;
  /** Leave it out to use the whole photo. */
  cut?: Cut;
  /** Makes dark photos match the others. */
  light?: number;
}

export const unsplash = ({ cut }: Pick<FreePhoto, "cut">) => ({ src, width }: { src: string; width: number }) =>
  `https://images.unsplash.com/photo-${src}?${cut ? `rect=${cut.x},${cut.y},${cut.width},${cut.height}&` : ""}w=${width}&q=75&auto=format`;
