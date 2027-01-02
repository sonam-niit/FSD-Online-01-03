import Link from "next/link";

export default function HomePage() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-4xl font-bold">Project Manager</h1>
      <p className="my-4 text-gray-600">Plan projects, assign tasks and track progress.</p>
      <Link href="/register" className="btn">Get started</Link>
    </div>
  );
}
