/** Which part of each maker's photo we show, in the photo's own pixels. The food is whole, or it fills all of the picture. */

import type { MakerId } from "@/lib/shop/makers";
import type { FreePhoto } from "@/lib/shop/photos";

type Cut = NonNullable<FreePhoto["cut"]>;

/** The big photo is 1.12 times as wide as it is high. */
export const BIG: Record<MakerId, Cut> = {
  nagy: { x: 846, y: 157, width: 3478, height: 3106 },
  hoda: { x: 480, y: 800, width: 3520, height: 3143 },
  samir: { x: 784, y: 157, width: 3479, height: 3106 },
  warda: { x: 1303, y: 103, width: 2984, height: 2664 },
  farid: { x: 0, y: 1161, width: 3024, height: 2700 },
};

/** The round one on the map is small, so it comes closer. */
export const SMALL: Record<MakerId, Cut> = {
  nagy: { x: 1332, y: 678, width: 2350, height: 2350 },
  hoda: { x: 1376, y: 1600, width: 1504, height: 1504 },
  samir: { x: 1113, y: 678, width: 2586, height: 2586 },
  warda: { x: 1921, y: 1132, width: 1509, height: 1509 },
  farid: { x: 1016, y: 1306, width: 1016, height: 1016 },
};
