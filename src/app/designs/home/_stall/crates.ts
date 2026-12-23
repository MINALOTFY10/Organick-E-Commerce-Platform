/** The crates on the market stall: which photo, and where the price sign stands in it. */

import type { MakerId } from "../../boards/_shared/makers";

export interface Crate {
  slug: string;
  maker: MakerId;
  photo: string;
  /** Height of the photo when it is 1250 wide. All places below are measured on that size. */
  height: number;
  /** 1 fills the crate exactly, more moves closer. */
  zoom: number;
  /** The lower middle of the sign. `hidden` is how much of it stands behind the food. */
  sign: { x: number; y: number; turn: number; hidden?: number };
  /** Where that point stands in the crate, in parts of its width and height. */
  at: { x: number; y: number };
  /** The food in front of the sign, drawn on the photo. */
  front?: string;
  light?: number;
  /** How many of the twelve columns it takes on a wide screen. */
  columns: 3 | 4 | 5 | 6;
}

export const CRATES: Crate[] = [
  {
    slug: "tomatoes", maker: "farid", photo: "1767978529638-ff1faefa00c5", height: 833, zoom: 1.15, columns: 5, sign: { x: 700, y: 735, turn: -4, hidden: 85 }, at: { x: 0.52, y: 0.86 },
    front: "M318 833 345 795 380 765 430 742 490 733 540 742 572 752 590 712 620 682 660 660 710 649 760 649 810 662 850 686 880 716 893 730 920 732 955 748 985 775 1005 810 1012 833Z",
  },
  {
    slug: "free-range-eggs", maker: "nagy", photo: "1623428454609-8ed6a4628b66", height: 833, zoom: 1.35, columns: 3, sign: { x: 625, y: 745, turn: 3, hidden: 70 }, at: { x: 0.5, y: 0.88 },
    front: "M467 833 472 790 490 750 520 712 560 688 610 677 660 678 710 692 750 722 775 765 787 833Z",
  },
  {
    slug: "cucumbers", maker: "farid", photo: "1449300079323-02e209d9d3a6", height: 938, zoom: 1.2, columns: 4, sign: { x: 690, y: 850, turn: -6, hidden: 50 }, at: { x: 0.5, y: 0.87 },
    front: "M205 938 225 910 270 880 340 865 420 862 500 852 600 838 680 822 750 800 830 775 900 757 960 745 1020 738 1080 740 1130 752 1165 772 1190 805 1190 835 1160 870 1120 900 1060 938Z",
  },
  { slug: "natural-yogurt", maker: "nagy", photo: "1571212515416-fef01fc43637", height: 1899, zoom: 1.1, columns: 3, sign: { x: 625, y: 1380, turn: 4 }, at: { x: 0.5, y: 0.9 } },
  { slug: "fresh-cow-milk", maker: "nagy", photo: "1639151082235-406d8eb262b9", height: 1667, zoom: 1.1, columns: 3, sign: { x: 625, y: 1334, turn: -3 }, at: { x: 0.5, y: 0.92 } },
  {
    slug: "strawberries", maker: "farid", photo: "1543158181-e6f9f6712055", height: 833, zoom: 1.1, columns: 6, sign: { x: 580, y: 700, turn: 4, hidden: 85 }, at: { x: 0.46, y: 0.84 },
    front: "M433 833 433 700 440 680 470 645 505 624 550 613 600 617 645 632 680 655 705 685 722 715 730 750 728 833Z",
  },
  {
    slug: "medjool-dates", maker: "warda", photo: "1679949499517-1ce03d17f20b", height: 833, zoom: 1.6, columns: 3, sign: { x: 665, y: 478, turn: -4, hidden: 55 }, at: { x: 0.5, y: 0.8 },
    front: "M558 455 565 440 590 425 620 420 650 427 672 445 688 470 692 450 700 432 720 422 745 415 765 407 790 410 808 420 825 445 845 465 858 500 862 540 860 580 850 610 820 632 795 633 765 620 735 595 712 570 700 580 690 620 665 645 625 650 600 630 590 590 582 550 572 510 560 480Z",
  },
  { slug: "forest-honey", maker: "warda", photo: "1773957949216-8a65f0750fdf", height: 833, zoom: 1.05, columns: 3, sign: { x: 640, y: 800, turn: 3 }, at: { x: 0.5, y: 0.93 } },
  {
    slug: "cardamom-rusk", maker: "hoda", photo: "1591608501532-a982bebd87d5", height: 833, zoom: 1.45, light: 1.35, columns: 3, sign: { x: 900, y: 632, turn: -2, hidden: 50 }, at: { x: 0.5, y: 0.82 },
    front: "M775 655 800 632 830 612 870 598 920 588 980 581 1050 580 1120 585 1180 595 1250 606 1250 690 1150 670 1000 672 900 680 830 700 790 700Z",
  },
  { slug: "unsalted-butter", maker: "nagy", photo: "1590912710024-6d51a6771abd", height: 1667, zoom: 1.1, columns: 3, sign: { x: 700, y: 1200, turn: 3 }, at: { x: 0.5, y: 0.92 } },
];
