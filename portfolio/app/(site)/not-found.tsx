import Link from "next/link";

export default function NotFound() {
  return (
    <main className="lost">
      <h1>This page didn&apos;t make the shortlist.</h1>
      <Link className="btn" href="/">Back to the home page</Link>
    </main>
  );
}
