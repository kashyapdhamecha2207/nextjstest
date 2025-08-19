import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Next.js + MUI App</h1>
      <ul>
        <li><Link href="/mui/drawer">mui/drawer</Link></li>
        <li><Link href="/mui/button">mui/button</Link></li>
        <li><Link href="/mui/card">mui/card</Link></li>
        <li><Link href="/mui/dialog">mui/dialog</Link></li>
        <li><Link href="/mui/typography">mui/typography</Link></li>
        <li><Link href="/mui/navigation/appbar">mui/navigation/appbar</Link></li>
        <li><Link href="/mui/navigation/tabs">mui/navigation/tabs</Link></li>
        <li><Link href="/profile/jenil">profile/jenil</Link></li>
        <li><Link href="/blog/101">blog/101</Link></li>
      </ul>
    </div>
  );
}
