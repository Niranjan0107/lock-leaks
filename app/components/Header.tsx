"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-white py-4 border-b-2 border-[#ECECEC] mb-1">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-1 gap-[83px]">

        {/* Logo */}
        <Link href="/" className="flex items-center lg:hidden">
          <Image
            src="/images/logo.svg"
            alt="Lock Leaks"
            width={110}
            height={30}
            priority
          />
        </Link>

        {/* Desktop: Logo + Nav */}
        <div className="hidden lg:flex items-center gap-6 rounded-full border border-gray px-5 py-3 ml-auto">

          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo.svg"
              alt="Lock Leaks"
              width={110}
              height={30}
              priority
            />
          </Link>

          <span className="h-6 w-px bg-gray-300" />

          <nav className="flex items-center text-sm font-medium nav">
            {[
              ["Services", "/services"],
              ["Pricing", "/pricing"],
              ["Resources", "/resources"],
              ["For Agencies", "/agencies"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-1 hover:text-brand leading-[24px]"
              >
                {label}
                <Image src="/images/arrow.svg" alt="" width={6} height={6} />
              </Link>
            ))}
          </nav>
        </div>

        {/* Desktop buttons */}
        <div className="hidden lg:flex items-center gap-3 py-3">
          <Link
            href="/login"
            className="rounded-full border border-gray px-9 py-3 text-sm font-medium hover:bg-gray-100 leading-[24px]"
            style={{ color: "var(--dark-color)" }}
          >
            Log in
          </Link>

          <Link
            href="/get-started"
            className="rounded-full px-6 py-3 text-sm font-medium text-white leading-[24px]"
            style={{ backgroundColor: "var(--brand-blue)" }}
          >
            Get Started Free
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden flex items-center justify-center p-2"
          aria-label="Toggle menu"
        >
          <span className="relative block h-[2px] w-6 bg-black before:absolute before:top-[-7px] before:h-[2px] before:w-6 before:bg-black after:absolute after:top-[7px] after:h-[2px] after:w-6 after:bg-black" />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-[#ECECEC] bg-white">
          <nav className="flex flex-col gap-4 px-6 py-6 text-sm font-medium">
            {[
              ["Services", "/services"],
              ["Pricing", "/pricing"],
              ["Resources", "/resources"],
              ["For Agencies", "/agencies"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-2"
              >
                {label}
                <Image src="/images/arrow.svg" alt="" width={8} height={8} />
              </Link>
            ))}

            <div className="mt-4 flex flex-col gap-3">
              <Link
                href="/login"
                className="rounded-full border border-gray px-6 py-3 text-center"
                onClick={() => setOpen(false)}
              >
                Log in
              </Link>

              <Link
                href="/get-started"
                className="rounded-full px-6 py-3 text-center text-white"
                style={{ backgroundColor: "var(--brand-blue)" }}
                onClick={() => setOpen(false)}
              >
                Get Started Free
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
