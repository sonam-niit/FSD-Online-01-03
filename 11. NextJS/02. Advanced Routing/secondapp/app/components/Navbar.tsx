import Link from "next/link";

export default function Navbar() {
  return (
    <div>
      <nav className="flex gap-4 p-6">
        <Link href="/contact" className="text-blue-400 hover:underline">Contact Us</Link>
        <Link href="/about" className="text-blue-400 hover:underline">About Us</Link>
        <Link href="/products" className="text-blue-400 hover:underline">Products</Link>
        <Link href="/login" className="text-blue-400 hover:underline">Login</Link>
      </nav>
    </div>
  );
}
