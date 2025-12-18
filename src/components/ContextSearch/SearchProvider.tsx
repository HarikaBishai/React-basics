import { useReducer } from "react";
import { initialState, searchReducer } from "./SearchReducer";
import { SearchContext } from "./useSearch";

export const SearchProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(searchReducer, initialState);

  return (
    <SearchContext.Provider value={{ state, dispatch }}>
      {children}
    </SearchContext.Provider>
  );
};
