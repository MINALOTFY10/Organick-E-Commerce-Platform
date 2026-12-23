import type { BoardFacts } from "../_shared/sheet";

export const FACTS: BoardFacts = {
  name: "Board 1: Names over the door",
  idea: "Old Cairo shopkeepers put their own name over the door, in two languages, in letters cut from wood. On Organick every maker gets a shopfront: the name is the biggest thing you see, and the food stands in the window below it.",
  palette: [
    { name: "Butter", hex: "#f5d57e", job: "Signs, and letters on dark paint" },
    { name: "Oxblood", hex: "#7b1226", job: "Raised letters, the Organick sign" },
    { name: "Shop teal", hex: "#14595c", job: "Painted wood around windows" },
    { name: "White", hex: "#ffffff", job: "Windows, some signs" },
    { name: "Dark wood", hex: "#26080e", job: "Text, gaps between shops" },
  ],
  fonts: [
    { name: "Rakkas", job: "The names on the signs, and the logo", sample: "قدرة سمير", family: "var(--font-rakkas)" },
    { name: "Alexandria", job: "Prices, lists and buttons. Wide and even, like letters painted on a shop door", sample: "طعمية، ٦ قطع", family: "var(--font-alexandria)" },
  ],
  layout: "A row of shopfronts. The breakfast maker comes first and is the largest. Every shop has a window and a door, and each door panel is something you can buy with one tap.",
  references: [
    { title: "The disappearing retro signs of downtown Cairo, Scoop Empire", took: "Look at Confiserie Syrienne: dark red cut-out letters, butter wall, two languages. Also Alexander's teal shopfront with its lit windows. The colours come from these two.", url: "https://scoopempire.com/the-disappearing-signs-of-downtown-cairo/" },
    { title: "Khatt: Egypt's Calligraphic Landscape, by Basma Hamdy and Noha Zayed", took: "A photo book about lettering on Egyptian shops, trucks and walls. Lettering is the decoration, so nothing else is needed.", url: "https://www.fontsinuse.com/uses/25654/khatt-egypt-s-calligraphic-landscape" },
  ],
  map: "On the wall of the building, as a painted map. Each area has a small sign in the same raised letters.",
  talabatTest: "No. I put the name \"talabat\" on the sign and it looks like the wrong building. The biggest words on the page are the makers' names, and Talabat's own name would be the smallest. My first version had a photo with a list and Add buttons under each sign. That looked like a restaurant page, so I redid it as a window and a door.",
  weakPoint: "It needs good makers with good names. With many makers the page gets long, so we would show the shops that are open and near you first.",
};
