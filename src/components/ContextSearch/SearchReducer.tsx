import type { SearchActionT, SearchStateT } from "./types";

export const initialState: SearchStateT = {
  query: "",
  results: [],
  loading: false,
  error: null,
};

export function searchReducer(
  state: SearchStateT,
  action: SearchActionT
): SearchStateT {
  switch (action.type) {
    case "SET_QUERY":
      return { ...state, query: action.payload };
    case "FETCH_START":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return { ...state, loading: false, error: null, results: action.payload };
    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}
