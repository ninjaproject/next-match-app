// components/Navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function TopNavBar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/message", label: "Message" },
    { href: "/lists", label: "List Item" },
    { href: "/members", label: "Member" },
  ];

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Left - Logo + App name */}
        <div className="flex items-center space-x-2">
          <img src="/logo.png" alt="Logo" className="h-4 w-4 object-contain" />
          <span className="text-xl font-bold text-gray-800">MyApp</span>
        </div>

        {/* Middle - Navigation links */}
        <div className="hidden md:flex space-x-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition ${
                pathname === link.href
                  ? "text-blue-600 font-semibold border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-blue-500"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right - Buttons */}
        <div className="flex space-x-4">
          <Link
            href="/auth/login"
            className="px-4 py-2 rounded-lg border border-blue-500 text-blue-500 hover:bg-blue-50 transition"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
          >
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
}
