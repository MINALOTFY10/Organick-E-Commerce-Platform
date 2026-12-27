/** The words of the page to write to the shop. */
import type { Text } from "@/lib/shop/lang";

export const PAGE = {
  title: { en: "Write to us", ar: "اكتبلنا" },
  description: {
    en: "Send a message to Organick, or find it here: opening hours, delivery areas and minutes, the fee and the smallest order.",
    ar: "ابعت رسالة لأورجانيك، أو شوف هنا: بنفتح إمتى، بنوصل فين وفي كام دقيقة، والتوصيل بكام وأقل طلب.",
  },
} satisfies Record<string, Text>;

export const SAY = {
  title: { en: "Tell us", ar: "احكي لنا" },
  lead: { en: "This shop is a portfolio project. Your message goes to its admin page.", ar: "المحل ده مشروع تجريبي، ورسالتك بتوصل لصفحة الإدارة بتاعته." },
  name: { en: "Your name", ar: "اسمك" },
  email: { en: "Email", ar: "الإيميل" },
  phone: { en: "Phone", ar: "التليفون" },
  message: { en: "Your message", ar: "رسالتك" },
  needName: { en: "Write your name", ar: "اكتب اسمك" },
  needEmail: { en: "Write your email, for example mona@mail.com", ar: "اكتب إيميلك، زي mona@mail.com" },
  needMessage: { en: "Write your message", ar: "اكتب رسالتك" },
  send: { en: "Send it", ar: "ابعتها" },
  short: { en: "In short", ar: "من الآخر" },
  sent: { en: "We have it", ar: "وصلتنا" },
  sentText: { en: "Thank you. This is what you wrote:", ar: "شكراً ليك. ده اللي كتبته:" },
  another: { en: "Write another one", ar: "اكتب واحدة تانية" },
  food: { en: "Look at the food", ar: "شوف الأكل" },
  open: { en: "When are you open?", ar: "بتفتحوا إمتى؟" },
  delivery: { en: "Delivery", ar: "التوصيل" },
  least: { en: "How small can an order be?", ar: "أقل طلب كام؟" },
  leastText: { en: "for the food, without delivery", ar: "للأكل، من غير التوصيل" },
  places: { en: "How long to my door?", ar: "بتوصلوا لحد عندي في قد إيه؟" },
  order: { en: "Where is my order?", ar: "طلبي فين؟" },
  orderText: { en: "Your orders show where each one is. While it is new, you can still cancel it there.", ar: "طلباتك بتقولك كل طلب وصل فين. ولو لسه جديد، تقدر تلغيه من هناك." },
  orders: { en: "My orders", ar: "طلباتي" },
} satisfies Record<string, Text>;

/** A limit has no reason that a visitor could guess, so we say the numbers. */
export const tooLong = (length: string, most: string): Text => ({ en: `Too long: ${length} of ${most} letters`, ar: `طويل شوية: ${length} حرف من ${most}` });
export const room = (left: string): Text => ({ en: `Room for ${left} more letters`, ar: `فاضل مكان لـ ${left} حرف` });

export const REFUSED = { title: { en: "We cannot take this", ar: "مش هينفع كده" }, text: { en: "Look at your answers again.", ar: "بص على إجاباتك تاني." } };
/** The API takes five messages in ten minutes from one address. */
export const WAIT = { title: { en: "That was a lot of messages", ar: "دي رسايل كتير" }, text: { en: "Wait ten minutes and send it again. What you wrote stays here.", ar: "استنى عشر دقايق وابعتها تاني. اللي كتبته لسه هنا." } };
