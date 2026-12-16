import Link from "next/link";
import Image from "next/image";

const socials = [
  {
    name: "Instagram",
    description: "Follow our everyday adventures in paradise.",
    icon: "◎",
    url: "https://www.instagram.com/withtheflowsz",
  },
  {
    name: "X / Twitter",
    description: "Another side of our everyday lives.",
    icon: "𝕏",
    url: "",
  },
  {
    name: "Amazon Storefront",
    description: "Discover some of our favorite things.",
    icon: "a",
    url: "",
  },
];

export default function BeyondThePages() {
  return (
    <main className="min-h-screen bg-[#F7F3E9] text-[#244735]">
      <div className="mx-auto max-w-xl px-5 py-6">

        <Link href="/" className="text-sm hover:underline">
          ← Return to Our Story
        </Link>

        <div className="relative mt-6 h-64 overflow-hidden rounded-xl border border-[#B4965D]">
          <Image
            src="/IMG_1979.jpeg"
            alt="Thomas and Hunter"
            fill
            sizes="(max-width: 640px) 100vw, 576px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>

        <header className="py-7 text-center">
          <p className="text-xs tracking-[0.3em]">
            THOMAS & HUNTER
          </p>
          <h1 className="mt-3 font-serif text-4xl italic">
            Beyond the Pages
          </h1>
          <p className="mt-3 text-sm opacity-75">
            There's more to our story than what fits
            between the pages.
          </p>
        </header>

        <div className="space-y-3">
          {socials.map((social) => {
            const content = (
              <>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-3xl">
                  {social.icon}
                </span>
                <div>
                  <h2 className="font-serif text-xl">
                    {social.name}
                  </h2>
                  <p className="mt-1 text-xs text-white/70">
                    {social.url ? social.description : "Coming soon"}
                  </p>
                </div>
              </>
            );

            const style = "flex items-center gap-4 rounded-xl border border-[#B4965D]/40 bg-[#244735] p-4 text-white transition";

            return social.url ? (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${style} hover:bg-[#325A43]`}
              >
                {content}
              </a>
            ) : (
              <div key={social.name} className={`${style} opacity-80`}>
                {content}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex justify-end">
          <Link
            href="/private"
            className="rounded-md border border-[#B4965D] px-4 py-2 text-xs text-[#8A6E36] hover:bg-[#B4965D]/10"
          >
            Private Access · 18+
          </Link>
        </div>

        <footer className="mt-10 text-center font-serif text-xs opacity-60">
          From Florida to Forever
        </footer>

      </div>
    </main>
  );
}
