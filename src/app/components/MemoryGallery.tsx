"use client";

import { useState, useEffect } from "react";

type Photo = {
  src: string;
  category: string;
};

const filters = [
  "All memories",
  "Florida",
  "Las Vegas",
  "New York",
  "Atlanta",
  "Caribbean",
  "Hawaii",
];

export default function MemoryGallery({
  photos,
}: {
  photos: Photo[];
}) {
  const [filter, setFilter] = useState("All memories");
  const [active, setActive] = useState<number | null>(null);

  const visible = photos.filter(
    (photo) =>
      filter === "All memories" ||
      photo.category === filter
  );

  useEffect(() => {
    if (active === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);

      if (event.key === "ArrowRight") {
        setActive((i) =>
          i === null ? null : (i + 1) % visible.length
        );
      }

      if (event.key === "ArrowLeft") {
        setActive((i) =>
          i === null
            ? null
            : (i - 1 + visible.length) % visible.length
        );
      }
    }

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [active, visible.length]);

  return (
    <section
      id="gallery"
      className="w-full overflow-hidden bg-[#f6f3ea] px-6 py-24 md:px-16"
    >
      <div className="mx-auto max-w-6xl">

        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#8d7864]">
            Through our lens
          </p>

          <h2 className="mt-6 font-serif text-5xl md:text-7xl">
            Moments worth keeping.
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-loose text-[#626459]">
            A little collection of the places,
            people, and moments that made us who we are.
          </p>
        </div>

        <div className="my-12 flex flex-wrap justify-center gap-3">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => {
                setActive(null);
                setFilter(item);
              }}
              className={`rounded-full border px-5 py-3 text-xs transition-colors ${
                filter === item
                  ? "border-[#263e39] bg-[#263e39] text-white"
                  : "border-[#8d7864]/30 text-[#526452] hover:bg-[#e6e8df]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="mb-6 text-center text-xs uppercase tracking-widest text-[#8d7864]">
          {visible.length} memories
        </p>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setActive(index)}
              className="group relative aspect-square min-w-0 overflow-hidden"
            >
              <img
                src={photo.src}
                alt={`Memory from ${photo.category}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <span className="absolute inset-x-0 bottom-0 bg-black/40 p-3 text-left text-xs text-white">
                {photo.category}
              </span>
            </button>
          ))}
        </div>

        <p className="mt-16 text-center font-serif text-3xl italic text-[#526452]">
          A lifetime of memories, one photograph at a time.
        </p>

      </div>

      {active !== null && visible[active] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black/95 p-4 text-white"
        >
          <button
            type="button"
            aria-label="Close photograph"
            onClick={() => setActive(null)}
            className="absolute right-6 top-5 text-4xl"
          >
            ×
          </button>

          <img
            src={visible[active].src}
            alt={`Memory from ${visible[active].category}`}
            className="max-h-[75dvh] max-w-full object-contain"
          />

          <div className="mt-6 flex items-center gap-8">
            <button
              type="button"
              aria-label="Previous photograph"
              onClick={() =>
                setActive(
                  (active - 1 + visible.length) %
                    visible.length
                )
              }
              className="px-4 py-2 text-3xl"
            >
              ‹
            </button>

            <div className="text-center">
              <p className="text-sm">
                {visible[active].category}
              </p>
              <p className="mt-2 text-xs text-white/60">
                {active + 1} / {visible.length}
              </p>
            </div>

            <button
              type="button"
              aria-label="Next photograph"
              onClick={() =>
                setActive((active + 1) % visible.length)
              }
              className="px-4 py-2 text-3xl"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
