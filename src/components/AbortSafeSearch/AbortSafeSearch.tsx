import { useEffect, useRef, useState } from "react";

type UserT = {
  id: number;
  name: string;
};

const AbortSafeSearch = () => {
  const [query, setQuery] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<UserT[]>([]);

  const abortRef = useRef<AbortController | null>(null);

  const fetchUsers = async (query: string) => {
    abortRef?.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setError(null);
    setLoading(true);
    try {
      const results = await fetch(
        `https://jsonplaceholder.typicode.com/users?name_like=${query}`,
        { signal: controller.signal }
      );
      if (!results.ok) {
        throw new Error("Failed to fetch users");
      }
      const data: UserT[] = await results.json();
      setResults(data);
    } catch (err: unknown) {
      if (err instanceof DOMException && err?.name != "AbortError")
        setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (query.trim()) {
      const timer = setTimeout(() => {
        fetchUsers(query);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [query]);

  return (
    <div>
      <h2>Search Users</h2>
      <input
        type="string"
        placeholder="Enter User"
        value={query}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          const value = e.target.value;
          setQuery(value);
          if (!value.trim()) {
            setError(null);
            setLoading(false);
            setResults([]);
          }
        }}
      />
      <div>
        {loading && <p>Loading ...</p>}
        {error && <p>{error}</p>}
        {!loading && !error && results.length === 0 && query && (
          <p>No results Found</p>
        )}
        <ul>
          {results.map((user: UserT) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AbortSafeSearch;
