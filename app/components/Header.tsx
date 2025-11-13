"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed w-full bg-[#1f1f1f] text-white rounded-full shadow-md px-8 py-4 mt-4 z-[99]">
      <div className="max-w-[1400px] mx-auto flex justify-between items-center">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/logo/KDG-Logo-Options-4.webp"
            alt="Logo"
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-10 text-sm font-medium">

          <Link href="/about" className="hover:text-gray-300 flex items-center gap-1">
            About Us
            <span className="text-[10px]">▼</span>
          </Link>

          <Link href="/services" className="hover:text-gray-300 flex items-center gap-1">
            Services
            <span className="text-[10px]">▼</span>
          </Link>

          <Link href="/sustainability" className="hover:text-gray-300">
            Sustainability
          </Link>

          <Link href="/csr" className="hover:text-gray-300">
            CSR
          </Link>

          <Link href="/tech" className="hover:text-gray-300">
            Tech-Led Logistics
          </Link>

          <Link href="/investor" className="hover:text-gray-300">
            Investor Relation
          </Link>

          {/* Contact Button */}
          <Link
            href="/contact"
            className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition"
          >
            Contact Us
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-3xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#1f1f1f] w-full px-6 pb-4 space-y-4 text-sm mt-4 rounded-2xl">
          <Link href="/about" className="block">About Us</Link>
          <Link href="/services" className="block">Services</Link>
          <Link href="/sustainability" className="block">Sustainability</Link>
          <Link href="/csr" className="block">CSR</Link>
          <Link href="/tech" className="block">Tech-Led Logistics</Link>
          <Link href="/investor" className="block">Investor Relation</Link>

          <Link
            href="/contact"
            className="block bg-orange-500 text-center text-white px-4 py-2 rounded-full"
          >
            Contact Us
          </Link>
        </div>
      )}
    </header>
  );
}
