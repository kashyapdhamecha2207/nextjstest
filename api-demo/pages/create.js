import { useEffect, useState } from "react";

export default function CreatePost() {
  const [response, setResponse] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Hello",
        body: "Next.js API test",
        userId: 1,
      }),
    })
      .then((res) => res.json())
      .then((data) => setResponse(data));
  }, []);

  if (!response) return <p>Creating post...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>POST Request - Create Post</h1>
      <pre>{JSON.stringify(response, null, 2)}</pre>
    </div>
  );
}
