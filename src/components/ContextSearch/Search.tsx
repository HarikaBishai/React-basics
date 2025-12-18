import { useEffect, useRef } from "react";
import { useSearch } from "./useSearch";
import type { UserT } from "./types";

const Search = () => {
  const { state, dispatch } = useSearch();

  const abortRef = useRef<AbortController | null>(null);

  const fetchUsers = async (query: string) => {
    abortRef?.current?.abort();

    const controller = new AbortController();
    abortRef.current = controller;
    dispatch({ type: "FETCH_START" });

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users?name_like=${query}`,
        {
          signal: controller.signal,
        }
      );
      if (!response.ok) {
        throw new Error("Failed to get users");
      }

      const results: UserT[] = await response.json();
      dispatch({ type: "FETCH_SUCCESS", payload: results });
    } catch (err: unknown) {
      if (!(err instanceof DOMException && err.name === "AbortError")) {
        dispatch({ type: "FETCH_ERROR", payload: "Something Went Wrong!" });
      }
    }
  };

  useEffect(() => {
    if (state.query) {
      const timeId = setTimeout(() => {
        fetchUsers(state.query);
      }, 400);
      return () => clearTimeout(timeId);
    }
  }, [state.query]);

  return (
    <div>
      <h2>Search</h2>

      <input
        type="string"
        placeholder="Enter Query"
        value={state.query}
        onChange={(e) => {
          const value = e.target.value;
          dispatch({ type: "SET_QUERY", payload: value });
          if (!value.trim()) {
            dispatch({ type: "RESET" });
          }
        }}
      />
      {state.loading && <p>Loading ...</p>}
      {state.error && <p>{state.error}</p>}
      {!state.loading &&
        !state.error &&
        state.query.trim() &&
        !state.results.length && <p> No Results Found</p>}
      <ul>
        {state.results.map((item) => {
          return <li key={item.id}>{item.name}</li>;
        })}
      </ul>
    </div>
  );
};

export default Search;
