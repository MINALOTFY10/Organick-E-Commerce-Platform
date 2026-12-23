/** The two product banners: what they say. Orange season is also built around one photo. */

import type { Text } from "../../_shared/lang";
import type { MakerId } from "../../boards/_shared/makers";
import type { FreePhoto } from "../_photos/photos";

export interface Poster {
  /** The id of the title. The admin page links to it. */
  id: string;
  slug: string;
  maker: MakerId;
  title: Text;
  line: Text;
  /** The words on the star, before and after the first one is in the order. */
  take: Text;
  another: Text;
}

export interface PhotoPoster extends Poster {
  photo: string;
  /** Leave it out to use the whole photo. */
  cut?: FreePhoto["cut"];
  /** Height of the photo when it is 1250 wide. */
  height: number;
  /** The edge of the food that lies on top of the paper, drawn on the photo at 1250 wide. */
  food: string;
}

export const ORANGES: PhotoPoster = {
  id: "oranges", slug: "oranges", maker: "farid",
  title: { en: "Orange season", ar: "موسم البرتقال" }, line: { en: "Thin skinned and full of juice. About five in a kilo.", ar: "قشرته رفيعة ومليان عصير. حوالي خمسة في الكيلو." },
  take: { en: "Take a kilo", ar: "خد كيلو" }, another: { en: "Another kilo", ar: "كيلو كمان" },
  photo: "1580052614034-c55d20bfee3b", cut: { x: 1130, y: 2440, width: 2000, height: 2000 }, height: 1250,
  food: "M80 635C81 619 83 604 85 588 87 573 90 557 94 542 98 527 102 512 107 497 111 482 117 468 122 453 128 439 134 425 140 411 146 396 152 382 159 368 167 355 174 341 183 328 191 315 201 303 211 290 221 278 231 267 242 256 253 244 263 233 275 222 287 212 299 202 312 193 325 184 338 176 351 167 364 159 378 150 391 142 405 134 419 126 434 119 448 112 463 106 478 100 493 95 509 90 525 87 540 84 557 83 573 82 589 81 605 82 621 83 637 84 653 85 669 86 685 88 701 89 717 92 733 95 748 99 764 103 779 107 794 112 809 118 824 123 839 130 854 137 868 143 882 151 896 159 910 167 923 176 936 185 949 194 962 205 974 215 986 225 998 236 1009 247 1021 258 1032 269 1043 281 1053 294 1062 307 1071 320 1080 333 1088 347 1095 361 1103 375 1110 389 1117 404 1123 418 1130 433 1135 448 1140 463 1145 478 1149 494 1153 509 1156 525 1158 540 1161 556 1162 572 1162 588 1163 603 1161 619 1160 635 1159 651 1158 666 1156 682 1154 697 1152 713 1150 728 1147 743 1143 759 1139 774 1135 789 1131 804 1125 818 1120 833 1114 848 1108 862 1101 876 1093 890 1086 903 1078 916 1069 930 1060 942 1051 955 1041 967 1031 979 1021 991 1010 1002 999 1013 988 1024 977 1035 965 1045 954 1055 941 1065 929 1074 917 1084 904 1093 891 1101 877 1110 864 1118 850 1126 836 1133 822 1140 807 1146 793 1152 778 1158 763 1163 748 1168 732 1172 716 1175 701 1178 685 1181 669 1183 653 1184 637 1186 621 1186 605 1187 589 1187 573 1187 557 1186 541 1185 525 1183 508 1182 492 1180 476 1178 459 1176 443 1173 427 1169 411 1166 394 1161 379 1155 363 1149 348 1141 334 1133 319 1125 305 1116 291 1107 277 1097 264 1087 251 1077 238 1066 226 1054 214 1042 202 1031 191 1018 180 1005 170 992 160 978 151 964 143 950 135 935 129 919 122 904 117 888 112 872 107 857 104 840 100 825 97 809 94 793 91 777 88 761 85 746 83 730 81 714 80 698 80 682 79 667 79 651 80 635Z",
};

export const BREAD: Poster = {
  id: "bread", slug: "whole-wheat-bread", maker: "hoda",
  title: { en: "Bread by eight", ar: "العيش الساعة ٨" }, line: { en: "The first loaves leave when we open.", ar: "أول رغيف بيخرج أول ما نفتح." },
  take: { en: "Take a loaf", ar: "خد رغيف" }, another: { en: "Another loaf", ar: "رغيف كمان" },
};
