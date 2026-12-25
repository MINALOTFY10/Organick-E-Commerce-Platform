import type { BoardFacts } from "../_shared/sheet";

const COMMONS = "https://commons.wikimedia.org/wiki/File:";

export const FACTS: BoardFacts = {
  name: "Board 2: Starring",
  idea: "Egyptian film posters print the actors' names as large as the picture. Here breakfast is the film, and the people who made it are the stars. The other groceries are the closing credits: item on one side, maker on the other.",
  palette: [
    { name: "Night ink", hex: "#1e1650", job: "Text, buttons, the credits" },
    { name: "Crimson", hex: "#cf0f2e", job: "The title and the first name" },
    { name: "Lemon", hex: "#ffdc3c", job: "Poster ground, names on dark" },
    { name: "Evening sky", hex: "#b9c8f4", job: "Second poster ground" },
    { name: "White", hex: "#ffffff", job: "Title outline, bottom strip" },
  ],
  fonts: [
    { name: "Rakkas", job: "Slanted titles and the logo. Its designer took it from Egyptian film posters of the 50s and 60s", sample: "فول وطعمية", family: "var(--font-rakkas)" },
    { name: "Aref Ruqaa", job: "The makers' names, in Ruqaa handwriting, as on posters. Arabic only: English names use Rakkas", sample: "قدرة سمير", family: "var(--font-ruqaa)" },
    { name: "Tajawal", job: "Everything you read or press", sample: "اطلب الفطار ده", family: "var(--font-tajawal)" },
  ],
  layout: "One whole breakfast fills the phone, and one button orders all of it. This is the fastest of the three for a person in a hurry. Groceries roll below as credits.",
  references: [
    { title: "Aghla Min Hayati, film poster", took: "Names down the side, a flat colour that fades to pale, slanted title at the bottom.", url: `${COMMONS}Aghla_Min_Hayati.jpg`, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Aghla_Min_Hayati.jpg/330px-Aghla_Min_Hayati.jpg" },
    { title: "Eye of Life, film poster", took: "The picture is tinted and melts into the background, so food photos from different places look like one family.", url: `${COMMONS}Eye_of_Life.jpg`, image: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Eye_of_Life.jpg" },
    { title: "El-Karnak, film poster", took: "A block of cast names in neat columns. This became the credits list.", url: `${COMMONS}El-Karnak.jpg`, image: "https://upload.wikimedia.org/wikipedia/commons/0/03/El-Karnak.jpg" },
  ],
  map: "As the title scene: the route draws itself across the poster after you order.",
  talabatTest: "No. Every poster needs a cast, and Talabat does not say who baked the bread. My first poster faded into orange, which is Talabat's colour, so I changed it.",
  weakPoint: "It depends on strong food photos, and someone must put each breakfast together. The credits list has no pictures, so it is slow for a big grocery shop.",
};
