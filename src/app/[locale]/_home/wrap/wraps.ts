/** The breakfasts in the main banner: their words and photos. The shop knows their prices. */

import type { Text } from "@/lib/shop/lang";
import type { MakerId } from "@/lib/shop/makers";

export interface Wrap {
  id: string;
  /** The product in the shop. */
  slug: string;
  name: Text;
  inside: Text;
  makers: MakerId[];
  shot: Shot;
}

/** One photo and how it stands in the banner. All photos are 3 wide by 2 high. */
export interface Shot {
  photo: string;
  /** Width on a wide screen, in hundredths of the screen. */
  width: number;
  /** How far the photo moves to the side, in parts of its own width. */
  shift: number;
  /** The middle of the food, in parts of the photo's width and height. */
  middle: { x: number; y: number };
  /** The edge of the food, drawn on the photo at 1250 by 833. This part lies on top of the paper. */
  food: string;
  /** The whole outline is inside the photo, so the food can also lie on paper below it. */
  whole: boolean;
}

export const WRAPS: Wrap[] = [
  {
    id: "taameya", slug: "taameya-breakfast", name: { en: "Taameya", ar: "طعمية" }, makers: ["samir", "hoda", "nagy"],
    inside: { en: "In baladi bread, with pickles and milky tea", ar: "في عيش بلدي، ومعاها مخلل وشاي بلبن" },
    shot: {
      photo: "1593001869807-9b07543c8688", width: 90, shift: -0.02, middle: { x: 0.385, y: 0.53 }, whole: false,
      food: "M0 0H235L300 45 370 78 398 96 403 118 440 138 470 160 482 166 498 174 520 180 526 190 540 196 546 206 556 222 570 236 580 250 583 262 579 272 583 285 583 305 576 325 572 338 578 348 590 347 605 346 625 353 645 357 660 360 680 368 697 367 712 377 720 392 728 405 738 418 738 428 750 430 762 437 768 452 765 462 767 475 763 495 752 512 742 520 730 530 722 545 713 551 717 560 718 590 717 700 713 760 714 833H0Z",
    },
  },
  {
    id: "eggs", slug: "eggs-breakfast", name: { en: "Eggs", ar: "بيض" }, makers: ["nagy", "hoda", "farid"],
    inside: { en: "Three from Nagy's hens, with warm bread and tea", ar: "تلات بيضات من فراخ ناجي، ومعاهم عيش سخن وشاي" },
    shot: {
      photo: "1759216280830-e3d4a195f104", width: 80, shift: -0.238, middle: { x: 0.477, y: 0.475 }, whole: true,
      food: "M596 142C745 142 870 262 872 392 874 535 750 656 598 656 446 656 322 540 322 395 322 255 446 142 596 142ZM892 150C905 122 950 106 1003 106 1062 107 1100 135 1108 172 1113 200 1112 225 1106 250L1105 262 1118 283 1100 360 1078 382C1062 398 1030 400 990 390L972 388 956 418 915 404 884 388 872 345 880 262 852 256C815 246 800 215 801 180 803 145 822 130 850 131Z",
    },
  },
  {
    id: "feteer", slug: "feteer-breakfast", name: { en: "Feteer", ar: "فطير" }, makers: ["hoda", "nagy", "warda"],
    inside: { en: "Straight from the oven, with white cheese and honey", ar: "لسه طالع من الفرن، ومعاه جبنة بيضا وعسل" },
    shot: {
      photo: "1692780941305-b93b13fb87b4", width: 72, shift: -0.174, middle: { x: 0.516, y: 0.53 }, whole: true,
      food: "M598 240C700 236 830 258 930 296 1040 340 1122 410 1125 490 1127 560 1060 630 960 676 880 712 790 736 705 737 560 738 420 705 310 640 220 585 165 530 165 470 166 400 230 340 330 298 410 262 500 242 598 240Z",
    },
  },
];
