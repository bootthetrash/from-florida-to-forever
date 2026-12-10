export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f5ef] text-[#292b26]">

      <header className="flex flex-wrap items-center justify-between gap-5 px-6 py-6 md:px-16">
        <a href="#" className="font-serif text-xl tracking-tight">
          From Florida to Forever.
        </a>
        <nav className="flex flex-wrap gap-6 text-xs uppercase tracking-widest">
          <a href="#story">Our Story</a>
          <a href="#adventures">Adventures</a>
          <a href="#gallery">Gallery</a>
          <a href="#connect">Connect</a>
        </nav>
      </header>

      <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-[linear-gradient(rgba(0,0,0,0.25),rgba(0,0,0,0.35)),url('/IMG_1979.jpeg')] bg-cover bg-center bg-no-repeat px-6 text-center text-white">
        <div className="relative z-10 max-w-4xl py-24">
          <p className="mb-8 text-xs uppercase tracking-[0.4em]">
            Two souls. One adventure.
          </p>
          <h1 className="font-serif text-6xl leading-none md:text-9xl">
            From Florida
            <br />
            <span className="italic">to Forever.</span>
          </h1>
          <p className="mx-auto mt-8 max-w-xl text-lg font-light leading-relaxed text-white/80">
            Somewhere between falling in love and chasing
            our dreams, we decided to make life one big
            adventure together.
          </p>
          <a
            href="#story"
            className="mt-10 inline-block border border-white/60 px-10 py-4 text-xs uppercase tracking-widest transition hover:bg-white hover:text-black"
          >
            Discover Our Story
          </a>
        </div>
      </section>

      <section id="story" className="overflow-hidden bg-[#f8f5ee] px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#8d7864]">
              The beginning of everything
            </p>
            <h2 className="font-serif text-5xl leading-tight md:text-7xl">
              Life looks better
              <br />
              <span className="italic">with you.</span>
            </h2>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-loose text-[#6b6b60]">
              From our first memories together in Florida to
              starting a new chapter as husbands in Hawaii,
              this is our little corner of the world. The
              adventures, the chaos, the laughter, and all
              the moments in between.
            </p>
          </div>

          <div className="relative mx-auto mt-16 grid max-w-5xl grid-cols-2 items-center gap-5 md:grid-cols-6 md:gap-0">
            {[
              {
                src: "/story/IMG_0180.jpeg",
                caption: "The little things.",
                style: "md:col-span-2 md:rotate-[-6deg] md:translate-y-8",
              },
              {
                src: "/story/IMG_7099.jpeg",
                caption: "Never a dull moment.",
                style: "md:col-span-2 md:rotate-[3deg] md:z-10",
              },
              {
                src: "/story/IMG_0602.jpeg",
                caption: "Making memories.",
                style: "md:col-span-2 md:rotate-[7deg] md:translate-y-12",
              },
              {
                src: "/story/IMG_2056.jpeg",
                caption: "My favorite person.",
                style: "md:col-start-2 md:col-span-2 md:rotate-[-4deg] md:-translate-y-2",
              },
              {
                src: "/story/20261107_144842_de2e8143.jpeg",
                caption: "Here's to forever.",
                style: "col-span-2 mx-auto w-3/4 md:mx-0 md:w-full md:col-span-2 md:rotate-[5deg] md:translate-y-6",
              },
            ].map((photo) => (
              <figure
                key={photo.src}
                className={`relative bg-white p-3 pb-5 shadow-xl transition-transform duration-500 hover:z-20 hover:rotate-0 hover:scale-105 motion-reduce:transition-none ${photo.style}`}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className="mt-4 text-center font-serif text-sm italic text-[#756b60] md:text-lg">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-20 text-center md:mt-28">
            <p className="font-serif text-3xl italic text-[#526451] md:text-4xl">
              Different places. Same favorite person.
            </p>
            <p className="mt-5 text-xs uppercase tracking-[0.3em] text-[#8d7864]">
              Florida &middot; Hawaii &middot; Forever
            </p>
          </div>
        </div>
      </section>

      <section id="adventures" className="bg-[#ebe7de] px-6 py-24 md:px-16">
        <p className="text-xs uppercase tracking-[0.3em]">
          Making memories
        </p>
        <h2 className="mb-12 mt-4 font-serif text-5xl">
          The chapters of us.
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              number: "01",
              title: "Where It Began",
              description: "Florida, where our story started.",
              color: "bg-[#b6a18b]",
            },
            {
              number: "02",
              title: "Beyond Home",
              description: "Exploring the world together.",
              color: "bg-[#899c91]",
            },
            {
              number: "03",
              title: "Island Life",
              description: "Our new chapter in Hawaii.",
              color: "bg-[#698b91]",
            },
          ].map((chapter) => (
            <article key={chapter.number}>
              <div className={`flex aspect-[4/5] items-end p-8 text-white ${chapter.color}`}>
                <span className="font-serif text-7xl opacity-60">
                  {chapter.number}
                </span>
              </div>
              <h3 className="mt-5 font-serif text-3xl">
                {chapter.title}
              </h3>
              <p className="mt-2 text-[#6b6b60]">
                {chapter.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="gallery" className="px-6 py-24 md:px-16">
        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em]">
            Through our lens
          </p>
          <h2 className="mt-4 font-serif text-5xl">
            Moments worth keeping.
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            "bg-[#bca594]",
            "bg-[#9ba99b]",
            "bg-[#d0b7a7]",
            "bg-[#849b9b]",
            "bg-[#9d9183]",
            "bg-[#c3b5a0]",
            "bg-[#a4b6b4]",
            "bg-[#c9a5a5]",
          ].map((color, index) => (
            <div
              key={index}
              className={`aspect-square ${color}`}
            />
          ))}
        </div>
      </section>

      <section id="connect" className="bg-[#263e39] px-6 py-24 text-center text-white">
        <p className="text-xs uppercase tracking-[0.3em]">
          The adventure continues
        </p>
        <h2 className="mt-6 font-serif text-5xl md:text-7xl">
          Come along with us.
        </h2>
        <p className="mx-auto mt-6 max-w-lg leading-relaxed text-white/70">
          A little love, a little chaos, and a whole lot
          of life. We&apos;re just getting started.
        </p>
      </section>

      <footer className="px-6 py-10 text-center">
        <p className="font-serif text-2xl">
          From Florida to Forever.
        </p>
        <p className="mt-3 text-xs uppercase tracking-widest text-[#8d7864]">
          Made with love in Hawaii.
        </p>
        <p className="mt-6 text-xs opacity-50">
          © 2026 From Florida to Forever.
        </p>
      </footer>

    </main>
  );
}
