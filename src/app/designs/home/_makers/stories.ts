/** What each maker's poster says and shows. Invented, like the makers themselves. */

import type { Text } from "../../_shared/lang";
import type { MakerId } from "../../boards/_shared/makers";
import type { FreePhoto } from "../_photos/photos";

export interface Story {
  maker: MakerId;
  line: Text;
  photo: FreePhoto;
  /** The photo is cut in the shape of the maker's own work. */
  shape: "pot" | "oven" | "can" | "comb" | "sun";
  tone: "blue" | "tint" | "deep" | "pink";
}

/** In the order visitors see them. The first one is open at the start. Not Samir: the main banner above already shows taameya. */
export const STORIES: Story[] = [
  { maker: "nagy", shape: "can", tone: "deep", photo: { id: "1632200823229-376320621350", cut: { x: 1790, y: 890, width: 1350, height: 1458 } }, line: { en: "Milked and delivered on the same day.", ar: "لبن النهارده بيوصل النهارده." } },
  { maker: "hoda", shape: "oven", tone: "tint", photo: { id: "1633624609375-9be838cab08a", cut: { x: 900, y: 1300, width: 2400, height: 3000 } }, line: { en: "The first bread is out before dawn.", ar: "أول عيش بيطلع قبل الفجر." } },
  { maker: "samir", shape: "pot", tone: "blue", photo: { id: "1786174045076-1cd880429ef1", cut: { x: 1568, y: 1291, width: 1632, height: 1632 } }, line: { en: "Beans on a low fire all night, taameya fried in the morning.", ar: "الفول على نار هادية طول الليل، والطعمية بتتقلي الصبح." } },
  { maker: "warda", shape: "comb", tone: "pink", photo: { id: "1642067958050-bfba120a57e2", cut: { x: 900, y: 100, width: 2540, height: 2740 } }, line: { en: "Straight from the comb, nothing added.", ar: "من الشمع للبرطمان، من غير إضافات." } },
  { maker: "farid", shape: "sun", tone: "blue", photo: { id: "1514936477380-5ea603b9a1ca", light: 1.3, cut: { x: 0, y: 500, width: 3024, height: 3266 } }, line: { en: "Picked in the morning, never stored.", ar: "مقطوف الصبح، ومابيتخزنش." } },
];
