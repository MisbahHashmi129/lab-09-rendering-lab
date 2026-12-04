import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Next.js Rendering Methods</h1>
      <ul>
        <li><Link href="/ssr">SSR Page</Link></li>
        <li><Link href="/ssg">SSG Page</Link></li>
        <li><Link href="/csr">CSR Page</Link></li>
      </ul>
    </div>
  );
}
