"use client";

import { CATEGORIES } from "../../_shared/catalog";
import type { Sort } from "../../_shared/search";
import { useShop } from "../../_shared/shop-provider";
import { useBrowse } from "../../_shared/use-browse";
import { Tile } from "../_ui/tile";
import { TONES } from "../_ui/tones";
import s from "../_ui/poster.module.css";

export default function Products() {
  const { copy, t } = useShop();
  const { query, category, sort, results, setQuery, setCategory, setSort, clear } = useBrowse();
  const current = CATEGORIES.find((item) => item.id === category);
  const title = category === "offers" ? copy.offers : current ? t(current.name) : copy.all;

  return (
    <>
      <div className={s.listHead} data-tone={current ? TONES[current.id] : "tomato"}>
        <h1>{title}</h1>
        <div className={s.filters}>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} aria-label={copy.search} placeholder={copy.searchHint} />
          <select aria-label={copy.category} value={category ?? ""} onChange={(event) => setCategory((event.target.value || null) as typeof category)}>
            <option value="">{copy.all}</option>
            <option value="offers">{copy.offers}</option>
            {CATEGORIES.map((item) => <option key={item.id} value={item.id}>{t(item.name)}</option>)}
          </select>
          <select aria-label={copy.sort} value={sort} onChange={(event) => setSort(event.target.value as Sort)}>
            <option value="popular">{copy.popular}</option>
            <option value="low">{copy.low}</option>
            <option value="high">{copy.high}</option>
          </select>
        </div>
      </div>
      {results.length ? (
        <ul className={s.wall}>{results.map((product) => <Tile key={product.slug} product={product} />)}</ul>
      ) : (
        <div className={s.message} data-tone="mango">
          <p>{copy.nothingFound}</p>
          <button type="button" className={s.primary} onClick={clear}>{copy.showAll}</button>
        </div>
      )}
    </>
  );
}
