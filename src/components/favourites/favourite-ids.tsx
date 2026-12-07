"use client";

import { createContext, useContext, useMemo } from "react";

const FavouriteIds = createContext<ReadonlySet<string>>(new Set());

export function FavouriteIdsProvider({ ids, children }: { ids: string[]; children: React.ReactNode }) {
  const set = useMemo(() => new Set(ids), [ids]);
  return <FavouriteIds.Provider value={set}>{children}</FavouriteIds.Provider>;
}

export function useFavouriteIds() {
  return useContext(FavouriteIds);
}
