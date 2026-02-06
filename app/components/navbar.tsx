"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-neutral-950/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        
        {/* Logo / Name */}
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-white"
        >
          Katie Turner
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 text-sm text-neutral-300 md:flex">
          <Link href="#services" className="transition hover:text-white">
            Services
          </Link>

          <Link href="#projects" className="transition hover:text-white">
            Projects
          </Link>

          <Link href="#about" className="transition hover:text-white">
            About
          </Link>

          <Link href="#contact" className="transition hover:text-white">
            Contact
          </Link>
        </div>

        {/* CTA Button */}
        <Link
          href="#contact"
          className="hidden rounded-xl bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-neutral-200 md:block"
        >
          Start a Project
        </Link>
      </nav>
    </header>
  );
}