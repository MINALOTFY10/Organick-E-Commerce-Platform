"use client";

import { CATEGORIES } from "../../_shared/catalog";
import type { Sort } from "../../_shared/search";
import { useShop } from "../../_shared/shop-provider";
import { useBrowse } from "../../_shared/use-browse";
import { Stop, StreetSign } from "../_ui/stop";
import s from "../_ui/street.module.css";

export default function Products() {
  const { copy, t } = useShop();
  const { query, category, sort, results, setQuery, setCategory, setSort, clear } = useBrowse();
  // Each category is a street, until the visitor sorts by price.
  const streets = sort === "popular"
    ? CATEGORIES.map((item) => ({ id: item.id, name: item.name, items: results.filter((product) => product.category === item.id) }))
    : [];

  return (
    <>
      <h1 className={s.pageTitle}>{copy.all}</h1>
      <div className={s.tools}>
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
      {results.length === 0 && (
        <div className={s.message}>
          <p>{copy.nothingFound}</p>
          <button type="button" className={s.primary} onClick={clear}>{copy.showAll}</button>
        </div>
      )}
      {streets.filter((street) => street.items.length).map((street) => (
        <section key={street.id}>
          <StreetSign name={street.name} />
          <ul className={s.stops}>{street.items.map((product) => <Stop key={product.slug} product={product} />)}</ul>
        </section>
      ))}
      {sort !== "popular" && <ul className={s.stops}>{results.map((product) => <Stop key={product.slug} product={product} />)}</ul>}
    </>
  );
}
