"use client";

import { CATEGORIES } from "../../_shared/catalog";
import type { Sort } from "../../_shared/search";
import { useShop } from "../../_shared/shop-provider";
import { useBrowse } from "../../_shared/use-browse";
import { Shelf } from "../_ui/shelf";
import s from "../_ui/shelf.module.css";

export default function Products() {
  const { copy, t } = useShop();
  const { query, category, sort, results, setSort, clear } = useBrowse();
  const heading = category === "offers" ? copy.offers : category ? t(CATEGORIES.find((item) => item.id === category)!.name) : copy.all;

  return (
    <>
      <div className={s.listHead}>
        <h1>{query ? `${copy.search}: ${query}` : heading}</h1>
        <label>
          <span>{copy.sort}</span>
          <select value={sort} onChange={(event) => setSort(event.target.value as Sort)}>
            <option value="popular">{copy.popular}</option>
            <option value="low">{copy.low}</option>
            <option value="high">{copy.high}</option>
          </select>
        </label>
      </div>
      {results.length ? (
        <Shelf products={results} kind="wall" eager />
      ) : (
        <div className={s.empty}>
          <p>{copy.nothingFound}</p>
          <button type="button" className={s.primary} onClick={clear}>{copy.showAll}</button>
        </div>
      )}
    </>
  );
}
