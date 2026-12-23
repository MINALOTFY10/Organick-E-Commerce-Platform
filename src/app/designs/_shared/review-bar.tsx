"use client";

/** The strip under each preview for moving between designs. It is not part of any design. */

import Link from "next/link";
import styles from "./review-bar.module.css";

export function ReviewBar({ current }: { current: number }) {
  return (
    <nav className={styles.bar} aria-label="Design previews" lang="en" dir="ltr">
      <Link href="/designs">All designs</Link>
      <ol>
        {[1, 2, 4, 5, 6].map((number) => (
          <li key={number}>
            <Link href={`/designs/${number}`} aria-current={number === current ? "true" : undefined} aria-label={`Design ${number}`}>
              {number}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
