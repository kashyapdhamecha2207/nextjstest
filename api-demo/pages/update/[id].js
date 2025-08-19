import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function UpdatePost() {
  const router = useRouter();
  const { id } = router.query;
  const [response, setResponse] = useState(null);

  useEffect(() => {
    if (id) {
      fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          title: "Updated Title",
          body: "Updated Body",
          userId: 1,
        }),
      })
        .then((res) => res.json())
        .then((data) => setResponse(data));
    }
  }, [id]);

  if (!response) return <p>Updating post...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>PUT Request - Update Post {id}</h1>
      <pre>{JSON.stringify(response, null, 2)}</pre>
    </div>
  );
}
