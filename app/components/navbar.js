"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 left-0 bg-white shadow-sm z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <img src="/al-irsyad-logo.png" alt="Logo" className="w-10 h-10" />
        <ul className="flex space-x-6 font-semibold">
          <li>
            <Link
              href="/"
              className="text-black hover:text-green-700 transition-colors duration-200"
            >
              HOME
            </Link>
          </li>
          <li>
            <Link
              href="#psb"
              className="text-black hover:text-green-700 transition-colors duration-200"
            >
              PSB Online
            </Link>
          </li>
          <li>
            <Link
              href="#about"
              className="text-black hover:text-green-700 transition-colors duration-200"
            >
              About us
            </Link>
          </li>
          <li>
            <Link
              href="#contact"
              className="text-black hover:text-green-700 transition-colors duration-200"
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
