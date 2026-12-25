"use client";

import { useSearchParams } from "next/navigation";
import { CATEGORIES } from "../../_shared/catalog";
import type { Sort } from "../../_shared/search";
import { useShop } from "../../_shared/shop-provider";
import { useBrowse } from "../../_shared/use-browse";
import { partById } from "../_ui/moments";
import { Plate } from "../_ui/plate";
import s from "../_ui/day.module.css";

export default function Products() {
  const { copy, t } = useShop();
  const { query, category, sort, results, setQuery, setCategory, setSort, clear } = useBrowse();
  const part = partById(useSearchParams().get("time"));
  const shown = part ? results.filter((product) => product.moments.includes(part.id)) : results;

  return (
    <>
      <div className={s.listHead} data-part={part?.id}>
        <h1>{part ? t(part.title) : copy.all}</h1>
        <div className={s.filters}>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} aria-label={copy.search} placeholder={copy.searchHint} />
          <select aria-label={copy.category} value={category ?? ""} onChange={(event) => setCategory((event.target.value || null) as typeof category)}>
            <option value="">{copy.category}</option>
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
      {shown.length ? (
        <ul className={s.platesGrid}>{shown.map((product) => <Plate key={product.slug} product={product} eager />)}</ul>
      ) : (
        <div className={s.empty}>
          <p>{copy.nothingFound}</p>
          <button type="button" onClick={clear} className={s.primary}>{copy.showAll}</button>
        </div>
      )}
    </>
  );
}
