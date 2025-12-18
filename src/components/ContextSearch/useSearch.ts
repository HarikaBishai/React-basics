import { createContext, useContext } from "react";
import type { SearchActionT, SearchStateT } from "./types";

export type SearchcContextT = {
  state: SearchStateT;
  dispatch: React.Dispatch<SearchActionT>;
};

export const SearchContext = createContext<SearchcContextT | null>(null);

export const useSearch = () => {
  const ctx = useContext(SearchContext);
  if (!ctx) {
    throw new Error("useSearch must be used within SearchProvider");
  }
  return ctx;
};
