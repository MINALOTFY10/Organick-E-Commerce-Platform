/** How this kind of food is made anywhere. It is general knowledge, and says nothing about the invented makers. */

import type { Text } from "@/lib/shop/lang";
import type { MakerId } from "@/lib/shop/makers";

interface Craft { title: Text; text: Text[] }

export const CRAFTS: Record<MakerId, Craft> = {
  samir: {
    title: { en: "One bean, twice", ar: "فول مرتين" },
    text: [
      { en: "Ful is dry fava beans and water in a pot with a narrow neck. It stays on a very low fire for hours, until the beans are soft all the way through.", ar: "الفول المدمس فول ناشف ومية في قدرة رقبتها ضيقة. بيفضل على نار هادية ساعات، لحد ما الحبة تدوب." },
      { en: "Egyptian taameya is made of the same bean, not of chickpeas. The beans are soaked, not cooked, then ground with herbs and onion and fried until they crackle.", ar: "والطعمية المصري من نفس الفول، مش من الحمص. الفول بيتنقع من غير ما يتسلق، ويتفرم مع الخضرة والبصل، ويتقلي لحد ما يقرمش." },
    ],
  },
  hoda: {
    title: { en: "Steam opens the loaf", ar: "البخار بيفتح الرغيف" },
    text: [
      { en: "Baladi bread is flour with its bran, water, yeast and salt. The dough is so soft that it can hardly be held.", ar: "العيش البلدي دقيق بردّته ومية وخميرة وملح. وعجينته طرية لدرجة إنها بالعافية تتمسك." },
      { en: "In a very hot oven the water in it turns to steam, and in a minute or two the flat loaf is a ball. When it cools it sinks, and the pocket stays: room for ful, taameya or cheese.", ar: "في فرن سخن جدًا المية بتبقى بخار، وفي دقيقة ولا اتنين الرغيف يتنفخ زي الكورة. ولما يبرد يهبط، ويفضل الجيب جواه: مكان للفول أو الطعمية أو الجبنة." },
    ],
  },
  nagy: {
    title: { en: "Milk does not wait", ar: "اللبن ما بيستناش" },
    text: [
      { en: "Fresh milk turns sour in a few warm hours. So it goes into the cold right after milking, and stays cold all the way to your door.", ar: "اللبن الطازة بيحمض في كام ساعة في الحر. عشان كده بيدخل التلاجة بعد الحلب على طول، ويفضل ساقع لحد بابك." },
      { en: "What does not go into a bottle becomes something else. Warm milk with a spoon of yesterday's yogurt is yogurt by the morning. Cream that is shaken long enough is butter.", ar: "واللي ما ينزلش في إزازة يبقى حاجة تانية. لبن دافي ومعلقة من زبادي امبارح يبقوا زبادي الصبح. والقشطة لو اتخضت كفاية تبقى زبدة." },
    ],
  },
  warda: {
    title: { en: "Dried by a thousand wings", ar: "ألف جناح بينشفوا العسل" },
    text: [
      { en: "What a bee brings home from a flower is mostly water. In the hive the bees fan it with their wings until it is thick, and then close the cell with wax. That is when honey is ready.", ar: "اللي النحلة بترجع بيه من الوردة أغلبه مية. جوه الخلية النحل بيهوّي عليه بجناحاته لحد ما يتقل، وبعدها يقفل العين بالشمع. ساعتها العسل يبقى جاهز." },
      { en: "The flowers decide its colour and its taste. And honey that gets hard in winter is not spoiled: put the jar in warm water.", ar: "الورد هو اللي بيحدد لونه وطعمه. والعسل اللي بيجمد في الشتا مش بايظ: حط البرطمان في مية دافية." },
    ],
  },
  farid: {
    title: { en: "The right day to pick", ar: "كل حاجة وليها يوم" },
    text: [
      { en: "Tomatoes, mangoes and bananas go on ripening after they are picked. Strawberries and oranges do not. They will never be sweeter than on the day they left the plant.", ar: "الطماطم والمانجو والموز بيكملوا استوا بعد القطف. الفراولة والبرتقان لأ. عمرهم ما هيبقوا أحلى من يوم ما اتقطفوا." },
      { en: "So the whole craft is to wait, and then to hurry. Nubaria is good at both: desert sand that was turned into fields, with sun nearly all year.", ar: "فالشغلانة كلها إنك تصبر، وبعدين تستعجل. والنوبارية شاطرة في الاتنين: رمل صحرا بقى غيطان، وشمس طول السنة تقريبًا." },
    ],
  },
};
