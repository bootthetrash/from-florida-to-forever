"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function PrivatePage() {
  const [confirmed, setConfirmed] = useState(false);

  return (
    <main className="min-h-screen bg-[#152B21] px-5 py-10 text-[#F7F3E9]">
      <div className="mx-auto max-w-md">

        <Link href="/exclusive" className="text-xs text-[#CBB17B]">
          ← Beyond the Pages
        </Link>

        <div className="mt-10 rounded-2xl border border-[#B4965D]/60 p-7 text-center">

          <p className="text-xs tracking-[0.3em] text-[#CBB17B]">
            THOMAS & HUNTER
          </p>

          {!confirmed ? (
            <>
              <h1 className="mt-5 font-serif text-4xl italic">
                Private Access
              </h1>

              <p className="mt-5 text-sm opacity-75">
                You must be 18 years or older to continue.
              </p>

              <button
                onClick={() => setConfirmed(true)}
                className="mt-7 w-full rounded-lg bg-[#B4965D] py-3 font-medium text-[#152B21]"
              >
                I am 18 or older
              </button>

              <Link
                href="/exclusive"
                className="mt-4 block text-sm opacity-70"
              >
                Return
              </Link>
            </>
          ) : (
            <>
              <h1 className="mt-5 font-serif text-4xl italic">
                Behind Closed Doors
              </h1>

              <div className="mt-6 overflow-hidden rounded-lg border border-[#B4965D] p-1.5">
                <Image
                  src="/private-cover.jpeg"
                  alt="Thomas and Hunter"
                  width={1242}
                  height={816}
                  className="h-auto w-full rounded-md"
                />
              </div>


              <a
                href="https://onlyfans.com/hunt.me777"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 block rounded-lg border border-[#B4965D] py-4 text-[#CBB17B]"
              >
                Exclusive Content · 18+
              </a>
            </>
          )}

        </div>
      </div>
    </main>
  );
}
