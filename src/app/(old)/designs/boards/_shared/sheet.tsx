/** The plain page around each board. It carries no style of its own, so the board is the only thing with a look. */

import Link from "next/link";
import type { Lang } from "../../_shared/lang";
import { FREE_PHOTOS } from "./food";
import s from "./sheet.module.css";

export interface Reference {
  title: string;
  took: string;
  url: string;
  /** Only for pictures that are in the public domain. */
  image?: string;
}

export interface BoardFacts {
  name: string;
  idea: string;
  palette: { name: string; hex: string; job: string }[];
  fonts: { name: string; job: string; sample: string; family: string }[];
  references: Reference[];
  layout: string;
  map: string;
  talabatTest: string;
  weakPoint: string;
}

/** A window of a given size. The home inside adapts to the window, not to the screen. */
function Frame({ lang, wide = false, children }: { lang: Lang; wide?: boolean; children: React.ReactNode }) {
  return <div className={wide ? s.desktop : s.phone} lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>{children}</div>;
}

export function Sheet({ facts, fontClass, banner, home }: {
  facts: BoardFacts; fontClass: string; banner: (lang: Lang) => React.ReactNode; home: (lang: Lang) => React.ReactNode;
}) {
  return (
    <div data-design="board" className={`${s.root} ${fontClass}`}>
      <header className={s.head}>
        <Link href="/designs/boards">All boards</Link>
        <h1>{facts.name}</h1>
        <p>{facts.idea}</p>
      </header>

      <section aria-label="Sample banner"><Frame lang="ar" wide>{banner("ar")}</Frame></section>

      <section className={s.part}>
        <h2>Rough home layout</h2>
        <p>{facts.layout}</p>
        <div className={s.phones}>
          <Frame lang="ar">{home("ar")}</Frame>
          <Frame lang="en">{home("en")}</Frame>
        </div>
      </section>
      <section aria-label="Home on a computer"><Frame lang="en" wide>{home("en")}</Frame></section>

      <section className={s.part}>
        <h2>Colours</h2>
        <ul className={s.palette}>
          {facts.palette.map(({ name, hex, job }) => (
            <li key={hex}><span style={{ background: hex }} /><strong>{name}</strong><code>{hex}</code><small>{job}</small></li>
          ))}
        </ul>
        <h2>Fonts</h2>
        <ul className={s.fonts}>
          {facts.fonts.map(({ name, job, sample, family }) => (
            <li key={name}><span lang="ar" dir="rtl" style={{ fontFamily: family }}>{sample}</span><strong>{name}</strong><small>{job}</small></li>
          ))}
        </ul>
        <h2>References</h2>
        <ul className={s.references}>
          {facts.references.map(({ title, took, url, image }) => (
            <li key={url}>
              {/* eslint-disable-next-line @next/next/no-img-element -- a public domain picture on another site, shown for review only */}
              {image && <img src={image} alt="" loading="lazy" />}
              <a href={url}>{title}</a>
              <p>{took}</p>
            </li>
          ))}
        </ul>
        <h2>Checks</h2>
        <dl className={s.checks}>
          <dt>Would Talabat&apos;s logo fit?</dt><dd>{facts.talabatTest}</dd>
          <dt>Where the map goes</dt><dd>{facts.map}</dd>
          <dt>Weak point</dt><dd>{facts.weakPoint}</dd>
        </dl>
        <p className={s.note}>
          Makers, ready food and prices are invented examples. Taameya photo: <a href={FREE_PHOTOS.taameya.page}>{FREE_PHOTOS.taameya.credit}</a>.
        </p>
      </section>
    </div>
  );
}
