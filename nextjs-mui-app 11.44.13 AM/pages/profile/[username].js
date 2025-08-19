import { useRouter } from "next/router";

export default function ProfilePage() {
  const { username } = useRouter().query;
  return <h1>Profile Page: {username}</h1>;
}

