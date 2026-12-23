/** The two product banners: what they say, and the photo behind the paper. */

import type { Text } from "../../_shared/lang";
import type { MakerId } from "../../boards/_shared/makers";

export interface Poster {
  slug: string;
  maker: MakerId;
  title: Text;
  line: Text;
  /** The words on the star, before and after the first one is in the order. */
  take: Text;
  another: Text;
  /** strip: a band of paper pasted over the photo. ripped: a sheet with a hole torn in it. */
  paper: "strip" | "ripped";
  photo: string;
  /** Height of the photo when it is 1250 wide. */
  height: number;
  /** The edge of the food that lies on top of the paper, drawn on the photo at 1250 wide. */
  food: string;
}

export const ORANGES: Poster = {
  slug: "oranges", maker: "farid", paper: "strip",
  title: { en: "Orange season", ar: "موسم البرتقال" }, line: { en: "Thin skinned and full of juice. About five in a kilo.", ar: "قشرته رفيعة ومليان عصير. حوالي خمسة في الكيلو." },
  take: { en: "Take a kilo", ar: "خد كيلو" }, another: { en: "Another kilo", ar: "كيلو كمان" },
  photo: "1614588876887-9d47fe5c33b7", height: 917.5,
  food: "M569 490C571 455 580 425 594 402 610 372 634 343 668 320 702 296 742 274 778 263 806 255 838 254 862 258 892 263 922 274 944 288 976 309 1006 342 1020 372 1032 396 1037 430 1037 460 1036 505 1022 545 998 580 972 617 936 652 900 675 870 692 830 698 795 698 750 697 706 684 674 667 640 646 612 616 596 588 578 556 568 522 569 490Z",
};

export const BREAD: Poster = {
  slug: "whole-wheat-bread", maker: "hoda", paper: "ripped",
  title: { en: "Bread by eight", ar: "العيش الساعة ٨" }, line: { en: "The first loaves leave when we open.", ar: "أول رغيف بيخرج أول ما نفتح." },
  take: { en: "Take a loaf", ar: "خد رغيف" }, another: { en: "Another loaf", ar: "رغيف كمان" },
  photo: "1574448857443-dc1d7e9c4dad", height: 836.7,
  food: "M386 429C388 418 398 406 412 396 424 385 440 377 456 371 486 360 512 354 538 349 545 340 556 336 570 342 588 344 600 340 606 336 616 333 626 335 632 338 652 330 676 328 692 334 716 342 738 356 758 375 790 380 824 383 850 390 888 398 922 402 946 409 974 420 992 434 1008 454 1024 474 1036 492 1038 502 1037 509 1030 511 1020 512 1000 517 976 516 950 517 912 518 872 516 838 513 806 511 780 510 752 508 722 508 700 500 672 497 640 492 612 486 586 480 556 475 528 474 502 472 478 469 456 467 440 462 422 455 404 450 392 445 387 440 385 434 386 429Z",
};
