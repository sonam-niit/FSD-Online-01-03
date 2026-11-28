import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="flex items-center justify-between bg-white px-10 py-5 shadow-sm">
            <Link href="/">Home</Link> | 
            <Link href="/about">About</Link> | 
            <Link href="/contact">Contact</Link> | 
            <Link href="/services">Services</Link> 
        </nav>
    )
}