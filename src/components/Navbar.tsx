'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/courses', label: 'Courses' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.png" alt="RealTech IT Academy" width={44} height={44} />
          <span className="font-bold text-lg text-gray-900">RealTech IT Academy</span>
        </Link>

        {/* desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors ${
                  active
                    ? 'text-[#004AAD] font-semibold'
                    : 'text-gray-700 hover:text-[#004AAD]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="rounded-xl px-4 py-2 text-sm bg-[#004AAD] text-white hover:bg-[#003580] transition-colors"
          >
            Enroll / Enquire
          </Link>
        </nav>

        {/* mobile button */}
        <button
          aria-label="Menu"
          onClick={() => setOpen(!open)}
          className="md:hidden inline-flex items-center rounded-xl border px-3 py-2"
        >
          {!open ? (
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M6 18L18 6" />
            </svg>
          )}
        </button>
      </div>

      {/* mobile drawer */}
      {open && (
        <div className="md:hidden border-t bg-white">
          <nav className="mx-auto max-w-7xl px-4 py-3 flex flex-col gap-3">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`text-base transition-colors ${
                    active
                      ? 'text-[#004AAD] font-semibold'
                      : 'text-gray-700 hover:text-[#004AAD]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-2 text-center bg-[#004AAD] text-white hover:bg-[#003580] transition-colors"
            >
              Enroll / Enquire
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}