"use client";

import Link from "next/link";
import { useState } from "react";
import { FaBars, FaTimes, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { site } from "@/data/site";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/70 bg-white/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex h-20 items-center justify-between px-5">

        {/* Logo */}

        <Link href="/" className="flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white">
            AJ
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {site.name}
            </h2>

            <p className="text-xs text-gray-500">
              Job Placement Consultancy
            </p>
          </div>

        </Link>

        {/* Desktop Menu */}

        <nav className="hidden lg:flex items-center gap-8">

          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="font-medium text-slate-700 transition hover:text-blue-600"
            >
              {item.label}
            </a>
          ))}

        </nav>

        {/* Right Buttons */}

        <div className="hidden lg:flex items-center gap-3">

          <a
            href={`tel:${site.phone}`}
            className="rounded-xl border border-blue-600 px-4 py-2 text-blue-600 transition hover:bg-blue-50"
          >
            <FaPhoneAlt />
          </a>

          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            className="rounded-xl bg-green-600 px-5 py-2 font-semibold text-white transition hover:bg-green-700 flex items-center gap-2"
          >
            <FaWhatsapp />
            WhatsApp
          </a>

        </div>

        {/* Mobile Button */}

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-2xl"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}

      {open && (
        <div className="border-t bg-white lg:hidden">

          <nav className="flex flex-col p-5">

            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-slate-700"
              >
                {item.label}
              </a>
            ))}

            <a
              href={`https://wa.me/${site.whatsapp}`}
              className="mt-4 rounded-xl bg-green-600 py-3 text-center font-semibold text-white"
            >
              WhatsApp
            </a>

          </nav>

        </div>
      )}
    </header>
  );
}