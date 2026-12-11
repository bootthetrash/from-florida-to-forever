"use client";

import { useState } from "react";

type Photo = {
  src: string;
  category: string;
  description?: string;
};

const stories: Record<string, string> = {
  Florida: "Where our story began. Before we knew how far life would take us, we had already found something worth holding onto.",
  "Las Vegas": "Between the city lights and endless adventures, we discovered that the best part of every destination was being together.",
  "New York": "A city full of dreams, unforgettable moments, and another beautiful chapter in the life we were building.",
  Atlanta: "Every road seemed to lead us somewhere new, but home was always wherever we were together.",
  Caribbean: "Somewhere between the ocean and the horizon, we made memories we would carry with us forever.",
  Hawaii: "The island that became more than a destination. It became part of our love story and the beginning of our forever.",
  Rainforest: "Beyond the city and beneath the Hawaiian canopy, another adventure awaited us. An entire island to discover together.",
};

export default function MemoryGallery({
  photos,
}: {
  photos: Photo[];
}) {
  const [page, setPage] = useState(-1);
  const [direction, setDirection] = useState("forward");

  const chapters = Array.from(
    new Set(photos.map((photo) => photo.category))
  );

  const photo = photos[page];

  function turn(next: number) {
    setDirection(next < page ? "backward" : "forward");
    setPage(Math.max(-1, Math.min(next, photos.length)));
  }

  return (
    <section
      id="gallery"
      className="overflow-hidden bg-[#f5f1e6] px-4 py-24 text-[#263d34] md:px-8"
    >
      <style>{`
        @keyframes bookForward {
          from {
            transform: perspective(1800px) rotateY(-75deg);
            opacity: .4;
          }
          to {
            transform: perspective(1800px) rotateY(0deg);
            opacity: 1;
          }
        }
        @keyframes bookBackward {
          from {
            transform: perspective(1800px) rotateY(75deg);
            opacity: .4;
          }
          to {
            transform: perspective(1800px) rotateY(0deg);
            opacity: 1;
          }
        }
        .memory-forward {
          animation: bookForward .65s ease-out;
          transform-origin: left center;
        }
        .memory-backward {
          animation: bookBackward .65s ease-out;
          transform-origin: right center;
        }
        @media (prefers-reduced-motion: reduce) {
          .memory-forward, .memory-backward {
            animation: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-6xl text-center">
        <p className="mb-5 text-xs uppercase tracking-[.35em] text-[#94836c]">
          Through our lens
        </p>

        <h2 className="font-serif text-5xl md:text-7xl">
          Our Book of Memories.
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-[#777568]">
          Every photograph holds a piece of our story.
          Open the book and discover the moments that
          brought us from Florida to forever.
        </p>

        <div className="mt-12">

          {page === -1 ? (
            <button
              type="button"
              onClick={() => turn(0)}
              className="relative mx-auto block aspect-[3/4] w-full max-w-[440px] cursor-pointer rounded-r-xl border-l-[14px] border-[#152d25] bg-[#263f35] p-5 text-[#e4d2aa] shadow-2xl transition-transform duration-500 hover:-translate-y-2"
              style={{
                boxShadow:
                  "7px 5px 0 #c9bea4, 12px 9px 0 #e5dcc6, 18px 20px 40px #0003",
              }}
            >
              <div className="flex h-full flex-col items-center justify-center border border-[#b6a078] px-5">
                <p className="text-[10px] uppercase tracking-[.3em]">
                  Two souls. One adventure.
                </p>

                <div className="my-8 text-3xl">
                  ❦
                </div>

                <h3 className="font-serif text-4xl leading-tight md:text-5xl">
                  From Florida
                  <br />
                  <em>to Forever.</em>
                </h3>

                <div className="my-6 h-px w-20 bg-[#b6a078]" />

                <p className="font-serif text-xl">
                  Our Book of Memories
                </p>

                <p className="mt-4 text-xs tracking-widest">
                  {photos.length} MEMORIES
                </p>

                <p className="mt-12 text-[10px] uppercase tracking-[.3em]">
                  Tap to open our story →
                </p>
              </div>
            </button>
          ) : photo ? (
            <div
              key={page}
              className={`memory-${direction} mx-auto grid max-w-5xl overflow-hidden rounded-lg border-[7px] border-[#263f35] bg-[#fffaf0] shadow-2xl md:grid-cols-2`}
            >
              <button
                type="button"
                aria-label="Previous memory"
                onClick={() => turn(page - 1)}
                className="relative flex min-h-[340px] cursor-pointer flex-col justify-center bg-[#eee6d4] p-5 md:min-h-[520px] md:p-8"
              >
                <img
                  src={photo.src}
                  alt={`A memory from ${photo.category}`}
                  className="mx-auto max-h-[460px] w-full object-contain shadow-lg"
                />

                <span className="mt-5 text-xs tracking-widest text-[#94836c]">
                  {String(page * 2 + 1).padStart(2, "0")}
                </span>

                <span className="absolute left-2 top-1/2 text-2xl text-[#94836c]">
                  ‹
                </span>
              </button>

              <button
                type="button"
                aria-label="Next memory"
                onClick={() => turn(page + 1)}
                className="relative flex min-h-[300px] cursor-pointer flex-col items-center justify-center border-[#d8cdb6] px-8 py-12 md:border-l md:px-14"
                style={{
                  background:
                    "linear-gradient(90deg,#e4dac5 0%,#fffaf0 8%,#fffaf0 95%,#eee5d2 100%)",
                }}
              >
                <p className="text-[10px] uppercase tracking-[.35em] text-[#94836c]">
                  A chapter of our lives
                </p>

                <h3 className="mt-6 font-serif text-4xl">
                  {photo.category}
                </h3>

                <div className="my-7 h-px w-16 bg-[#b6a078]" />

                <p className="font-serif text-xl italic leading-relaxed text-[#6f695b]">
                  {photo.description ||
                    stories[photo.category] ||
                    "Another little piece of our forever."}
                </p>

                <span className="mt-10 text-xs tracking-widest text-[#94836c]">
                  {String(page * 2 + 2).padStart(2, "0")}
                </span>

                <span className="absolute right-3 top-1/2 text-2xl text-[#94836c]">
                  ›
                </span>

                <span className="absolute bottom-0 right-0 h-8 w-8 bg-[#ded3bc] [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => turn(-1)}
              className="mx-auto flex aspect-[3/4] w-full max-w-[440px] flex-col items-center justify-center rounded-lg bg-[#263f35] p-10 text-[#e4d2aa] shadow-2xl"
            >
              <span className="text-4xl">❦</span>
              <h3 className="mt-8 font-serif text-5xl">
                To be continued...
              </h3>
              <p className="mt-6 font-serif text-xl italic">
                Our forever is only just beginning.
              </p>
              <p className="mt-12 text-xs uppercase tracking-widest">
                Return to the beginning
              </p>
            </button>
          )}

        </div>

        {page >= 0 && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => turn(page - 1)}
              className="rounded-full border border-[#c8c0ae] px-5 py-3"
            >
              ← Previous
            </button>

            <span className="text-xs uppercase tracking-widest">
              {page < photos.length
                ? `${page + 1} of ${photos.length}`
                : "The next chapter awaits"}
            </span>

            <button
              type="button"
              onClick={() => turn(page + 1)}
              disabled={page >= photos.length}
              className="rounded-full border border-[#c8c0ae] px-5 py-3 disabled:opacity-30"
            >
              Next →
            </button>
          </div>
        )}

        <div className="mt-14">
          <p className="mb-5 text-xs uppercase tracking-[.3em] text-[#94836c]">
            Explore our chapters
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => turn(-1)}
              className="rounded-full bg-[#263f35] px-5 py-3 text-xs text-white"
            >
              Book Cover
            </button>

            {chapters.map((chapter) => (
              <button
                type="button"
                key={chapter}
                onClick={() =>
                  turn(photos.findIndex(
                    (p) => p.category === chapter
                  ))
                }
                className={`rounded-full border border-[#c8c0ae] px-5 py-3 text-xs transition-colors hover:bg-[#e5ddcc] ${
                  photo?.category === chapter
                    ? "bg-[#e5ddcc]"
                    : ""
                }`}
              >
                {chapter}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
