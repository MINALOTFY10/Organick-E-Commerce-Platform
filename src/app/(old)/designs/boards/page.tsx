import Link from "next/link";
import s from "../index.module.css";
import { FACTS as names } from "./names/facts";
import { FACTS as starring } from "./starring/facts";
import { FACTS as wrap } from "./wrap/facts";

const BOARDS = [{ path: "names", facts: names }, { path: "starring", facts: starring }, { path: "wrap", facts: wrap }];

export default function BoardsIndex() {
  return (
    <div data-design="index" className={s.root}>
      <h1>Three identity boards</h1>
      <p>Each board has one idea, a banner, a rough home page in Arabic and English, colours, fonts and references. Pick one.</p>
      <ul>
        {BOARDS.map(({ path, facts }) => (
          <li key={path}>
            <h2><Link href={`/designs/boards/${path}`}>{facts.name}</Link></h2>
            <p>{facts.idea}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
