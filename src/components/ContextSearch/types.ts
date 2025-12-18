export type UserT = {
  id: number;
  name: string;
};
export type SearchStateT = {
  query: string;
  results: UserT[];
  error: null | string;
  loading: boolean;
};

export type SearchActionT =
  | { type: "SET_QUERY"; payload: string }
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: UserT[] }
  | { type: "FETCH_ERROR"; payload: string }
  | { type: "RESET" };
