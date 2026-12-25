import { Moon, Sun, Sunrise, Sunset, type LucideIcon } from "lucide-react";
import type { Moment } from "../../_shared/catalog";
import type { Text } from "../../_shared/lang";

export const BASE = "/designs/2";

export interface DayPart {
  id: Moment;
  /** First hour of this part of the day. */
  from: number;
  icon: LucideIcon;
  name: Text;
  title: Text;
  line: Text;
  shop: Text;
}

export const DAY: DayPart[] = [
  {
    id: "morning", from: 8, icon: Sunrise,
    name: { en: "Morning", ar: "الصبح" },
    title: { en: "Good morning. Bread first?", ar: "صباح الخير. نبدأ بالعيش؟" },
    line: { en: "Eggs, milk, honey and everything else breakfast needs.", ar: "بيض ولبن وعسل وكل اللي الفطار محتاجه." },
    shop: { en: "Shop breakfast", ar: "تسوق الفطار" },
  },
  {
    id: "noon", from: 12, icon: Sun,
    name: { en: "Midday", ar: "الضهر" },
    title: { en: "Lunch needs a plan", ar: "الغدا محتاج خطة" },
    line: { en: "Vegetables, chicken and pasta for the big meal of the day.", ar: "خضار وفراخ ومكرونة لأهم أكلة في اليوم." },
    shop: { en: "Shop lunch", ar: "تسوق الغدا" },
  },
  {
    id: "evening", from: 17, icon: Sunset,
    name: { en: "Evening", ar: "المغرب" },
    title: { en: "Tea time, then dinner", ar: "شاي العصاري، وبعده العشا" },
    line: { en: "Rusk for the tea, something light for the pan.", ar: "بقسماط للشاي، وحاجة خفيفة للطاسة." },
    shop: { en: "Shop tea and dinner", ar: "تسوق الشاي والعشا" },
  },
  {
    id: "night", from: 21, icon: Moon,
    name: { en: "Night", ar: "بالليل" },
    title: { en: "Something sweet before midnight", ar: "حاجة حلوة قبل نص الليل" },
    line: { en: "Fruit, dates and ice cream. We deliver until twelve.", ar: "فاكهة وبلح وآيس كريم. بنوصل لحد ١٢." },
    shop: { en: "Shop late treats", ar: "تسوق حلويات بالليل" },
  },
];

export const partAt = (hour: number) => DAY.findLast((part) => hour >= part.from) ?? DAY[0];
export const partById = (id: string | null) => DAY.find((part) => part.id === id) ?? null;
