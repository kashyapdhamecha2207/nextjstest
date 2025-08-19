import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function DeletePost() {
  const router = useRouter();
  const { id } = router.query;
  const [response, setResponse] = useState(null);

  useEffect(() => {
    if (id) {
      fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: "DELETE",
      })
        .then((res) => setResponse({ status: res.status, id }));
    }
  }, [id]);

  if (!response) return <p>Deleting post...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>DELETE Request - Post {id}</h1>
      <pre>{JSON.stringify(response, null, 2)}</pre>
    </div>
  );
}
