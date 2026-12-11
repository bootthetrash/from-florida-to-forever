"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import chapters from "./chapters.json";


const rotations: Record<string, number> = {
  "IMG_0570.jpeg": -90,
  "IMG_0553.jpeg": 90,
  "IMG_0340.jpeg": -90,
  "IMG_0341.jpeg": -90,
  "IMG_0342.jpeg": -90,
  "IMG_2002.jpeg": 90,
  "IMG_2056.jpeg": 90,
};


const captions: Record<string, string> = {
  "IMG_7889.jpeg": "Somewhere along the way, we became each other's favorite person.",
  "IMG_1328.jpeg": "Life was never boring when we were together.",
  "IMG_7426.png": "The friendships we made became part of our story.",
  "IMG_0570.jpeg": "Sharing little moments in a big city.",
  "IMG_0627.jpeg": "Exploring New York, one unexpected discovery at a time.",
  "IMG_0666.jpeg": "Even the scary moments became reasons to laugh.",
  "IMG_1184.jpeg": "The people who made Atlanta unforgettable.",
  "IMG_1420.jpeg": "Sometimes the simplest moments make the best memories.",
  "IMG_0335.jpeg": "On Waikiki Beach, as the sun began to rise, I asked Hunter to spend forever with me. He said yes.",
  "IMG_1608.jpeg": "Finding paradise together.",
  "IMG_1931.jpeg": "Another adventure before beginning our new life.",
  "IMG_0341.jpeg": "Taking the time to enjoy every moment together.",
  "IMG_0342.jpeg": "More laughter, more adventures, and more memories.",
  "IMG_0343.jpeg": "Discovering a world beyond the one we knew.",
  "IMG_1935.jpeg": "Our next destination was forever.",
  "IMG_2003.jpeg": "Discovering the little things that make Hawaii feel like home.",
  "IMG_2056.jpeg": "More sunsets. More adventures. A lifetime of memories still waiting to be made."
};

const pages = chapters.flatMap((chapter, index) => {
  const sentences = chapter.paragraphs
    .flatMap(paragraph =>
      paragraph.trim().match(/[^.!?]+[.!?]+|[^.!?]+$/g) || []
    )
    .map(sentence => sentence.trim())
    .filter(Boolean);

  const groups: string[] = [];
  const target = Math.max(chapter.images.length, 1);
  let cursor = 0;

  for (let i = 0; i < target; i++) {
    const remaining = sentences.length - cursor;
    const slots = target - i;
    const amount = Math.ceil(remaining / slots);
    groups.push(
      sentences.slice(cursor, cursor + amount).join("\n\n")
    );
    cursor += amount;
  }

  const count = Math.max(groups.length, chapter.images.length, 1);

  return Array.from({ length: count }, (_, i) => ({
    chapter: index,
    title: chapter.headings[0] || chapter.id,
    first: i === 0,
    text: groups[i] ||
      captions[(chapter.images[i] || "").split("/").pop() || ""] ||
      "Another memory from our adventure together.",
    image: chapter.images[i] || "",
  }));
});

pages.push({
  chapter: chapters.length - 1,
  title: "And so, our forever begins.",
  first: true,
  text: "We traveled thousands of miles, made countless memories, and discovered a world we never imagined would become ours.\n\nBut the greatest adventure was never finding paradise.\n\nIt was finding each other.\n\nTo be continued...",
  image: ""
});

export default function Storybook() {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const [loaded, setLoaded] = useState(false);
  const touch = useRef({ x: 0, y: 0 });
  const total = pages.length;
  const current = pages[page - 1];

  function turn(n: number) {
    setDirection(n);
    setPage(p => Math.max(0, Math.min(total, p + n)));
  }

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem("forever-story-page"));
      if (Number.isFinite(saved))
        setPage(Math.max(0, Math.min(total, saved)));
    } catch {}
    setLoaded(true);
  }, [total]);

  useEffect(() => {
    if (loaded) {
      try {
        localStorage.setItem("forever-story-page", String(page));
      } catch {}
    }
  }, [page, loaded]);

  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.target instanceof HTMLSelectElement) return;
      if (e.key === "ArrowRight") turn(1);
      if (e.key === "ArrowLeft") turn(-1);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [total]);

  return (
    <main className="reader">
      <header className="topbar">
        <Link href="/explore">Explore Our Life →</Link>
        <span>Our Story</span>
        <select
          suppressHydrationWarning
          aria-label="Select chapter"
          value={current?.chapter ?? -1}
          onChange={e => {
            const n = Number(e.target.value);
            setPage(n === -1 ? 0 :
              pages.findIndex(p => p.chapter === n) + 1);
          }}
        >
          <option value={-1}>Cover</option>
          {chapters.map((c, i) => (
            <option key={c.id} value={i}>
              {c.headings[0] || c.id}
            </option>
          ))}
        </select>
          <a
            href="/exclusive"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#435641",
              color: "#fffaf0",
              padding: "8px 12px",
              borderRadius: "6px",
              fontSize: "12px",
              textDecoration: "none",
              whiteSpace: "nowrap",
              marginLeft: "8px"
            }}
          >
            Exclusive Content
          </a>
      </header>

      <div
        className="book"
        onTouchStart={e => {
          touch.current = {
            x: e.touches[0].clientX,
            y: e.touches[0].clientY
          };
        }}
        onTouchEnd={e => {
          const dx = e.changedTouches[0].clientX - touch.current.x;
          const dy = e.changedTouches[0].clientY - touch.current.y;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5)
            turn(dx < 0 ? 1 : -1);
        }}
      >
        <div
          key={page}
          className={`sheet ${direction < 0 ? "reverse" : ""}`}
        >
          {page === 0 ? (
            <button className="cover" onClick={() => turn(1)}>
              <small>A LOVE STORY</small>
              <h1>From Florida<br />to Forever</h1>
              <em>Thomas &amp; Hunter</em>
              <span className="open">Open our story →</span>
            </button>
          ) : (
            <div className={`spread ${!current.image ? "text-only" : ""} ${!current.text ? "photo-only" : ""}`}>
              {current.image && (
                <div className="photo">
                  <img
                    src={current.image}
                    alt={current.title}
                    style={{
                      transform: `rotate(${rotations[
                        current.image.split("/").pop() || ""
                      ] || 0}deg) rotate(${page === 38 ? 180 : 0}deg)`,
                      maxWidth: "100%",
                      maxHeight: "100%"
                    }}
                  />
                </div>
              )}
              <div className="paper">
                <small>CHAPTER {current.chapter + 1}</small>
                {current.first && <h2>{current.title}</h2>}
                {current.text && <p>{current.text}</p>}
                <span className="number">{page}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <footer className="controls">
        <div className="navigation">
          <button disabled={page === 0} onClick={() => turn(-1)}>
            ← Back
          </button>
          <span>{page === 0 ? "COVER" : `${page} / ${total}`}</span>
          <button disabled={page === total} onClick={() => turn(1)}>
            Next →
          </button>
        </div>
        <div className="track">
          <div style={{width: `${page / total * 100}%`}} />
        </div>
        <small className="hint">Swipe to turn the page</small>
      </footer>

      <style jsx>{`
        .reader {
          height: 100dvh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background: #e8e3d7;
          color: #263e39;
          padding: max(10px, env(safe-area-inset-top)) 12px
                   max(10px, env(safe-area-inset-bottom));
        }
        .topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          width: 100%;
          max-width: 1050px;
          margin: 0 auto 12px;
          min-height: 36px;
          font-size: 12px;
        }
        .topbar span {
          font-family: Georgia, serif;
          font-style: italic;
          font-size: 16px;
        }
        select {
          max-width: 42%;
          background: transparent;
        }
        .book {
          flex: 1;
          min-height: 0;
          width: 100%;
          max-width: 1050px;
          margin: 0 auto;
          border: 4px solid #263e39;
          border-radius: 5px 12px 12px 5px;
          overflow: hidden;
          perspective: 1800px;
          touch-action: pan-y;
          box-shadow: 0 4px 0 #c4b8a2,
                      0 7px 0 #eee5d5,
                      0 10px 0 #b9ad97,
                      0 16px 30px #263e3933;
        }
        .sheet {
          height: 100%;
          animation: forward .45s ease-out;
          transform-origin: left center;
        }
        .reverse {
          animation: backward .45s ease-out;
          transform-origin: right center;
        }
        .cover {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 22px;
          padding: 20px;
          color: white;
          background:
            linear-gradient(#142b2855,#142b28aa),
            url('/IMG_1979.jpeg') center / cover;
        }
        h1 {
          font: 400 clamp(38px, 7vw, 76px)/1.05 Georgia, serif;
        }
        .cover small {
          letter-spacing: .35em;
          font-size: 10px;
        }
        .cover em {
          font: italic 20px Georgia, serif;
        }
        .open {
          border: 1px solid #ffffff88;
          border-radius: 30px;
          padding: 13px 24px;
          margin-top: 15px;
        }
        .spread {
          height: 100%;
          display: grid;
          grid-template-rows: minmax(0, 44%) minmax(0, 56%);
          background: #f8f3e8;
        }
        .photo {
          min-height: 0;
          overflow: hidden;
          padding: 10px;
          background: #eee8db;
        }
        .photo img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .paper {
          min-height: 0;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          padding: 16px 22px;
          background: linear-gradient(
            90deg,#e8decb,#faf6ed 6%,#f8f3e8
          );
        }
        .paper small {
          letter-spacing: .25em;
          font-size: 10px;
          opacity: .65;
          margin-bottom: 10px;
        }
        h2 {
          font: 400 clamp(23px, 4vw, 38px)/1.1 Georgia, serif;
          margin-bottom: 12px;
        }
        p {
          font: 400 16px/1.4 Georgia, serif;
          white-space: pre-line;
        }
        .number {
          margin-top: auto;
          padding-top: 12px;
          text-align: center;
          font-size: 10px;
          opacity: .5;
        }
        .text-only {
          grid-template-rows: minmax(0, 1fr);
        }
        .photo-only {
          grid-template-rows: minmax(0, 85%) minmax(0, 15%);
        }
        .controls {
          width: 100%;
          max-width: 1050px;
          margin: 20px auto 0;
        }
        .navigation {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .navigation button {
          min-height: 44px;
          border-radius: 30px;
          padding: 10px 20px;
          background: #263e39;
          color: white;
          font-size: 13px;
        }
        .navigation button:disabled {
          opacity: .25;
        }
        .navigation span {
          font-size: 11px;
          letter-spacing: .12em;
        }
        .track {
          height: 3px;
          background: #263e3922;
          margin-top: 12px;
          border-radius: 4px;
          overflow: hidden;
        }
        .track div {
          height: 100%;
          background: #526452;
          transition: width .3s;
        }
        .hint {
          display: block;
          text-align: center;
          font-size: 10px;
          opacity: .5;
          margin-top: 6px;
        }
        @media (min-width: 768px) and (orientation: landscape) {
          .reader { padding: 20px 24px; }
          .spread {
            grid-template-columns: 1fr 1fr;
            grid-template-rows: minmax(0, 1fr);
          }
          .paper {
            padding: 30px;
            justify-content: flex-start;
          }
          .paper p { font-size: 17px; line-height: 1.55; }
          .photo { padding: 20px; }
          .text-only { grid-template-columns: 1fr; }
          .photo-only { grid-template-columns: 1fr 1fr; }
          .hint { display: none; }
        }
        @keyframes forward {
          from { opacity: .3; transform: rotateY(-15deg); }
          to { opacity: 1; transform: rotateY(0); }
        }
        @keyframes backward {
          from { opacity: .3; transform: rotateY(15deg); }
          to { opacity: 1; transform: rotateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .sheet { animation: none; }
        }
      `}</style>
    </main>
  );
}
