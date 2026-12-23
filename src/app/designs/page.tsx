import Link from "next/link";
import s from "./index.module.css";

const DESIGNS = [
  { id: 1, name: "Shelf", idea: "A supermarket aisle. Products stand on a green shelf edge with yellow price tags." },
  { id: 2, name: "Day", idea: "Shop by time of day. Move the sun and the sky, the headline and the food change." },
  { id: 4, name: "Poster", idea: "Hand-painted film posters. Big lettering, one strong colour for each category." },
  { id: 5, name: "Aubergine", idea: "Calm and premium. Few things on screen, thin type, one question at a time in checkout." },
  { id: 6, name: "Street", idea: "The delivery map is the shop front. Tap a street sign to choose your area." },
];

const SCREENS = [
  { name: "Home", path: "" },
  { name: "Products", path: "/products" },
  { name: "Product", path: "/products/mangoes" },
  { name: "Basket", path: "/cart" },
  { name: "Checkout", path: "/checkout" },
];

export default function DesignsIndex() {
  return (
    <div data-design="index" className={s.root}>
      <h1>Organick designs</h1>
      <p><Link href="/designs/home">Open the new home page</Link>. It is built from board 3, The wrap.</p>
      <p>Below are the round 1 designs. None of them is the final design. We kept the banners and fonts from Poster and the map from Street. There are also <Link href="/designs/boards">the three identity boards</Link>.</p>
      <ul>
        {DESIGNS.map(({ id, name, idea }) => (
          <li key={id}>
            <h2><Link href={`/designs/${id}`}>{id}. {name}</Link></h2>
            <p>{idea}</p>
            <nav aria-label={`${name} screens`}>
              {SCREENS.map((screen) => <Link key={screen.name} href={`/designs/${id}${screen.path}`}>{screen.name}</Link>)}
            </nav>
          </li>
        ))}
      </ul>
    </div>
  );
}
