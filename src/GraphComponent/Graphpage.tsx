import { useEffect, useMemo, useState } from "react";
import type { PostObjecT, GraphDataT } from "./types";
import BarChart from "./BarChart";
const GraphPage = () => {
  const [posts, setPosts] = useState<PostObjecT[]>([]);

  useEffect(() => {
    async function getData() {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await res.json();
      const manipulatedPosts: PostObjecT[] = data.map((post: PostObjecT) => ({
        ...post,
        userId: Math.floor(Math.random() * 5) + 1,
      }));
      setPosts(manipulatedPosts);
    }
    getData();
  }, []);

  const graphData = useMemo(() => {
    const values = posts.reduce((acc, val: PostObjecT) => {
      if (!acc[val.userId]) {
        acc[val.userId] = {
          userId: val.userId,
          count: 0,
          posts: [],
        };
      }
      acc[val.userId]["count"]++;
      acc[val.userId]["posts"].push(val);
      return acc;
    }, {} as Record<string, GraphDataT>);
    return Object.values(values);
  }, [posts]);

  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <BarChart data={graphData} />
    </div>
  );
};

export default GraphPage;
