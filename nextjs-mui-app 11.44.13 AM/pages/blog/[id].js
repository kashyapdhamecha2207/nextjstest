import { useRouter } from "next/router";

export default function BlogPage() {
  const { id } = useRouter().query;
  return <h1>Blog Post ID: {id}</h1>;
}
