import Link from "next/link";

const links = [
  {
    title: "Our Private World",
    subtitle: "Exclusive access · 18+",
    url: "https://onlyfans.com/hunt.me777",
    featured: true,
  },
  {
    title: "Behind the Scenes",
    subtitle: "Follow our everyday adventures",
    url: "https://www.instagram.com/withtheflowsz",
    featured: true,
  },
];

export default function ExclusivePage() {
  return (
    <main className="min-h-screen bg-[#f8f4eb] text-[#354635]">
      <div className="mx-auto max-w-xl px-6 py-8">

        <nav className="flex justify-center gap-8 border-b border-[#d2d5c8] pb-5 text-sm">
          <Link href="/">Cover</Link>
          <span className="border-b border-[#52664d] pb-1">
            Exclusive Content
          </span>
        </nav>

        <header className="py-10 text-center">
          <p className="text-[10px] tracking-[0.3em] uppercase">
            From Florida to Forever
          </p>

          <h1 className="mt-5 font-serif text-4xl sm:text-5xl">
            Beyond the Pages
          </h1>

          <p className="mt-4 font-serif italic text-[#73806a]">
            Not everything makes it into the storybook.
          </p>
        </header>

        <div className="mx-auto h-72 max-w-sm overflow-hidden rounded-t-[160px] rounded-b-md">
          <img
            src="/IMG_1979.jpeg"
            alt="Our little corner of paradise"
            className="h-full w-full object-cover"
          />
        </div>

        <p className="mx-auto max-w-sm py-8 text-center font-serif text-lg leading-relaxed">
          You've seen our adventures.
          <br />
          Now discover a little more of us.
        </p>

        <section className="mx-auto grid max-w-sm gap-4">
          {links.map((link) => (
            <a
              key={link.title}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-between rounded-md border p-5 transition-all hover:scale-[1.02] ${
                link.featured
                  ? "border-[#435641] bg-[#435641] text-[#fffaf0]"
                  : "border-[#b5c0ab] text-[#354635]"
              }`}
            >
              <div>
                <h2 className="font-serif text-xl">
                  {link.title}
                </h2>
                <p className="mt-2 text-xs opacity-75">
                  {link.subtitle}
                </p>
              </div>
              <img
                src={
                  link.url.includes("onlyfans.com")
                    ? "https://cdn.simpleicons.org/onlyfans/00AFF0"
                    : "https://cdn.simpleicons.org/instagram/E4405F"
                }
                alt={link.url.includes("onlyfans.com") ? "OnlyFans" : "Instagram"}
                className="h-11 w-11 rounded-xl bg-white p-2 object-contain"
              />
            </a>
          ))}
        </section>

        <div className="py-10 text-center">
          <Link href="/" className="text-sm hover:underline">
            ← Return to Our Story
          </Link>
        </div>

        <footer className="border-t border-[#d2d5c8] pt-6 text-center text-[10px] tracking-[0.3em]">
          FLORIDA ♡ FOREVER
        </footer>

      </div>
    </main>
  );
}
