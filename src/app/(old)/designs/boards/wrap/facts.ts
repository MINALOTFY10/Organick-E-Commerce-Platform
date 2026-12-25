import type { BoardFacts } from "../_shared/sheet";

export const FACTS: BoardFacts = {
  name: "Board 3: The wrap (اللفة)",
  idea: "Breakfast before work in Cairo comes wrapped in paper. Here the page is that paper: printed in two inks, folded in four, and stamped by the maker. You open it, choose what goes inside, and send it.",
  palette: [
    { name: "Ink blue", hex: "#1b3aa8", job: "Text, lines, buttons" },
    { name: "Pink ink", hex: "#ff9db0", job: "The open sheet, the printing shift" },
    { name: "Both inks", hex: "#1b2473", job: "Stamps, where the two inks cross" },
    { name: "Blush", hex: "#ffe3e8", job: "Quiet background" },
    { name: "Paper", hex: "#ffffff", job: "Main background" },
  ],
  fonts: [
    { name: "Rakkas", job: "Titles, choices and stamps, printed with a small pink shift", sample: "اللفة", family: "var(--font-rakkas)" },
    { name: "Tajawal", job: "Everything you read or press", sample: "عيش بلدي مع مخلل", family: "var(--font-tajawal)" },
  ],
  layout: "The first thing on the page is the order itself: one sheet with four folds. Tap a fold to change it, and the sentence below tells you what you get. Groceries are printed across the paper as running text: tap a name to take it. Both parts work, so try them.",
  references: [
    { title: "The View From Cairo: the Made in Egypt look, It's Nice That", took: "Everyday Egyptian packaging, such as a printed bag of nuts and a coffee bag in Arabic and English. Loud print on cheap paper, made with care.", url: "https://www.itsnicethat.com/articles/the-view-from-cairo-made-in-egypt-aesthetic-photography-graphic-design-011024" },
    { title: "Corona chocolate, a redesign idea by Nouran Elsaigh", took: "An old Egyptian food brand with few flat colours and its mark on every wrapper. From here: few colours, used everywhere.", url: "https://packagingoftheworld.com/2019/04/corona.html" },
  ],
  map: "Printed on the paper beside the stamp, in the same two inks, with the route as a fold line.",
  talabatTest: "No for the paper and the folds. The grocery list is the weakest answer of the three boards: it says less about the makers. My first version was a grid of product boxes. It failed the test, so I replaced it with running print.",
  weakPoint: "It is the most playful board, so it feels less \"proud\" than your three words ask for. Pink may also be the wrong colour for you. The running print gets hard to scan with many products.",
};
