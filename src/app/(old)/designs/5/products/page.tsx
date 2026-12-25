"use client";

import { CATEGORIES } from "../../_shared/catalog";
import type { Sort } from "../../_shared/search";
import { useShop } from "../../_shared/shop-provider";
import { useBrowse } from "../../_shared/use-browse";
import { Item } from "../_ui/item";
import s from "../_ui/aubergine.module.css";

export default function Products() {
  const { copy, t } = useShop();
  const { query, category, sort, results, setQuery, setCategory, setSort, clear } = useBrowse();
  const current = CATEGORIES.find((item) => item.id === category);

  return (
    <>
      <h1 className={s.pageTitle}>{category === "offers" ? copy.offers : current ? t(current.name) : copy.all}</h1>
      <div className={s.tools}>
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} aria-label={copy.search} placeholder={copy.searchHint} />
        <select className={s.phoneOnly} aria-label={copy.category} value={category ?? ""} onChange={(event) => setCategory((event.target.value || null) as typeof category)}>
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
      {results.length ? (
        <ul className={s.even}>{results.map((product, index) => <Item key={product.slug} product={product} eager={index < 6} />)}</ul>
      ) : (
        <div className={s.quiet}>
          <p>{copy.nothingFound}</p>
          <button type="button" className={s.primary} onClick={clear}>{copy.showAll}</button>
        </div>
      )}
    </>
  );
}
