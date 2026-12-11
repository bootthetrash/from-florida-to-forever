import MemoryGallery from "../components/MemoryGallery";
import galleryPhotos from "../components/galleryPhotos.json";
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
        <div className="mx-auto max-w-6xl">

          <div className="mb-20 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-[#8d7864]">
              Making memories
            </p>
            <h2 className="mt-5 font-serif text-5xl md:text-7xl">
              The chapters of us.
            </h2>
            <p className="mx-auto mt-6 max-w-xl leading-relaxed opacity-70">
              Every place holds a memory. Every memory
              brought us a little closer to forever.
            </p>
          </div>

          <article id="florida">
            <div className="grid items-center gap-10 md:grid-cols-2">

              <div className="relative overflow-hidden">
                <img
                  src="/adventures/florida/IMG_0994.jpeg"
                  alt="Making memories together in Florida"
                  className="aspect-[4/5] w-full object-cover"
                />
                <span className="absolute bottom-5 left-6 font-serif text-7xl text-white">
                  01
                </span>
              </div>

              <div className="md:px-8">
                <p className="text-xs uppercase tracking-[0.3em] text-[#8d7864]">
                  Chapter One
                </p>

                <h3 className="mt-5 font-serif text-5xl leading-tight md:text-6xl">
                  Where It All Began.
                </h3>

                <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#526452]">
                  Tampa &amp; St. Petersburg, Florida
                </p>

                <div className="my-8 h-px w-16 bg-[#8d7864]" />

                
                <p className="text-base leading-relaxed opacity-75">
                  Before there was an us, there was a version
                  of me who had almost forgotten what it felt
                  like to truly enjoy life.
                </p>

                <p className="mt-5 text-base leading-relaxed opacity-75">
                  For years, my world had become incredibly
                  small. Somewhere between working, staying
                  home, and trying to make someone else happy,
                  I had lost a little of myself.
                </p>

                <p className="mt-6 font-serif text-3xl italic text-[#526452]">
                  Then I met Hunter.
                </p>

                <p className="mt-5 text-base leading-relaxed opacity-75">
                  There was something about his energy that
                  I couldn&apos;t explain. Every time I walked
                  past the bar where he worked, I found myself
                  hoping he was there. He made me smile without
                  even trying. Even something as simple as
                  spending Tuesday nights playing Mario Party
                  became something I looked forward to.
                </p>

                <p className="mt-5 text-base leading-relaxed opacity-75">
                  Life eventually pulled us in different
                  directions, but some people have a way of
                  finding their way back into your story.
                </p>

                <p className="mt-5 text-base leading-relaxed opacity-75">
                  When we finally crossed paths again, neither
                  of us could have imagined what was about to
                  happen. What started with a simple hello
                  turned into countless nights of laughter,
                  incredible friendships, spontaneous
                  adventures, and memories that would change
                  our lives forever.
                </p>

                <p className="mt-6 font-serif text-2xl leading-relaxed text-[#526452]">
                  Florida wasn&apos;t where we found our forever.
                  <br />
                  It was where we found each other.
                </p>

<p className="mt-8 font-serif text-3xl italic text-[#526452]">
                  And that was only the beginning.
                </p>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                "IMG_0275.jpeg",
                "IMG_1863.jpeg",
                "IMG_2359.jpeg",
                "IMG_7889.jpeg",
              ].map((photo, index) => (
                <div key={photo} className="overflow-hidden">
                  <img
                    src={`/adventures/florida/${photo}`}
                    alt={`Florida memory ${index + 1}`}
                    className="aspect-[3/4] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <p className="font-serif text-3xl italic text-[#526452]">
                Where our world became ours.
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-[#8d7864]">
                Florida · Chapter 01
              </p>
            </div>
          </article>

          <article id="finding-each-other" className="mt-24 border-t border-[#8d7864]/20 pt-24">

            <div className="grid items-center gap-10 md:grid-cols-2">

              <div className="md:px-8">
                <p className="text-xs uppercase tracking-[0.3em] text-[#8d7864]">
                  Chapter Two
                </p>

                <h3 className="mt-5 font-serif text-5xl leading-tight md:text-6xl">
                  Finding Each Other Again.
                </h3>

                <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#526452]">
                  Las Vegas &amp; Back to Florida
                </p>

                <div className="my-8 h-px w-16 bg-[#8d7864]" />

                <p className="text-base leading-relaxed opacity-75">
                  Sometimes life has to fall apart before
                  you can begin putting it back together.
                  After a difficult chapter in my life,
                  I left Florida and spent two months
                  in Las Vegas.
                </p>

                <p className="mt-5 text-base leading-relaxed opacity-75">
                  When I returned, I found myself walking
                  into a familiar bar and seeing a familiar
                  face. There was Hunter, with that same
                  energy that had drawn me to him from
                  the very beginning.
                </p>

                <p className="mt-6 font-serif text-3xl italic text-[#526452]">
                  This time, nothing was holding us back.
                </p>

                <p className="mt-5 text-base leading-relaxed opacity-75">
                  A simple invitation to hang out turned
                  into something incredible. We lit up
                  the town together, surrounded ourselves
                  with amazing people, and built a circle
                  of more than thirty friends.
                </p>

                <p className="mt-5 text-base leading-relaxed opacity-75">
                  There was always somewhere to go,
                  someone to see, and another memory
                  waiting to be made. For the first time
                  in years, I felt like I was really living.
                </p>

                <p className="mt-8 font-serif text-3xl italic text-[#526452]">
                  I found more than love. I found myself again.
                </p>
              </div>

              <div className="relative overflow-hidden">
                <img
                  src="/adventures/las-vegas/IMG_2272.jpeg"
                  alt="Celebrating life with friends"
                  className="aspect-[4/5] w-full object-cover"
                />
                <span className="absolute bottom-5 left-6 font-serif text-7xl text-white">
                  02
                </span>
              </div>

            </div>

            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                "IMG_0354.jpeg",
                "IMG_0360.jpeg",
                "IMG_1328.jpeg",
                "IMG_7426.png",
              ].map((photo, index) => (
                <div key={photo} className="overflow-hidden">
                  <img
                    src={`/adventures/las-vegas/${photo}`}
                    alt={`Finding ourselves memory ${index + 1}`}
                    className="aspect-[3/4] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <p className="font-serif text-3xl italic text-[#526452]">
                Some people bring you back to life.
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-[#8d7864]">
                Finding Each Other Again · Chapter 02
              </p>
            </div>

          </article>

          <article id="new-york" className="mt-24 border-t border-[#8d7864]/20 pt-24">

            <div className="mb-12 text-center">
              <p className="text-xs uppercase tracking-[0.3em] text-[#8d7864]">
                Chapter Three
              </p>

              <h3 className="mt-5 font-serif text-5xl md:text-7xl">
                A City of Dreams.
              </h3>

              <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#526452]">
                New York &amp; New Jersey
              </p>
            </div>

            <div className="relative overflow-hidden">
              <img
                src="/adventures/new-york/IMG_0602.jpeg"
                alt="Together on our New York adventure"
                className="aspect-[16/10] w-full object-cover md:aspect-[21/9]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

              <span className="absolute bottom-6 left-8 font-serif text-8xl text-white">
                03
              </span>
            </div>

            <div className="mx-auto max-w-2xl py-14 text-center">

              <p className="font-serif text-3xl italic text-[#526452]">
                A different city. Just the two of us.
              </p>

              <div className="mx-auto my-8 h-px w-16 bg-[#8d7864]" />

              <p className="text-lg leading-loose opacity-75">
                Back in Florida, there was always someone
                around, somewhere to be, and something
                happening. But New York was different.
                This adventure belonged to just us.
              </p>

              <p className="mt-6 text-lg leading-loose opacity-75">
                From experiencing Broadway together to
                exploring the American Dream Mall, we
                spent our days discovering new places,
                laughing, and enjoying each other&apos;s
                company away from our usual world.
              </p>

              <p className="mt-6 text-lg leading-loose opacity-75">
                It was a reminder of how much fun we
                could have together, no matter where
                we were. We didn&apos;t need a familiar
                place or a room full of people to make
                incredible memories.
              </p>

              <p className="mt-8 font-serif text-3xl italic text-[#526452]">
                The world felt bigger with you beside me.
              </p>

            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                "IMG_0560.jpeg",
                "IMG_0570.jpeg",
                "IMG_0627.jpeg",
                "IMG_0666.jpeg",
              ].map((photo, index) => (
                <div key={photo} className="overflow-hidden">
                  <img
                    src={`/adventures/new-york/${photo}`}
                    alt={`New York memory ${index + 1}`}
                    className="aspect-[3/4] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <p className="font-serif text-3xl italic text-[#526452]">
                Anywhere feels like home with you.
              </p>

              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-[#8d7864]">
                New York · Chapter 03
              </p>
            </div>

          </article>

<article id="atlanta" className="mt-24 min-w-0 border-t border-[#8d7864]/20 pt-24">

  <div className="mb-12 text-center">
    <p className="text-xs uppercase tracking-[0.3em] text-[#8d7864]">
      Chapter Four
    </p>

    <h3 className="mt-5 font-serif text-5xl md:text-7xl">
      More Than a Party.
    </h3>

    <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#526452]">
      Atlanta, Georgia
    </p>
  </div>

  <div className="relative overflow-hidden">
    <img
      src="/adventures/atlanta/IMG_1183.jpeg"
      alt="Our Atlanta adventure with friends"
      className="h-auto w-full object-contain"
    />
    <span className="absolute bottom-6 left-8 font-serif text-8xl text-white drop-shadow-lg">
      04
    </span>
  </div>

  <div className="my-12 grid grid-cols-2 divide-x divide-[#8d7864]/30 text-center">
    <div>
      <p className="font-serif text-6xl text-[#526452]">23</p>
      <p className="mt-3 text-xs uppercase tracking-widest">People</p>
    </div>
    <div>
      <p className="font-serif text-6xl text-[#526452]">7</p>
      <p className="mt-3 text-xs uppercase tracking-widest">Unforgettable days</p>
    </div>
  </div>

  <div className="grid items-center gap-12 md:grid-cols-2">

    <div className="grid min-w-0 grid-cols-2 gap-4">
      {["6632961356856095371.jpeg", "IMG_0553.jpeg", "IMG_1184.jpeg", "IMG_1420.jpeg"].map((photo, index) => (
        <div key={photo} className={`min-w-0 overflow-hidden ${index % 2 === 1 ? "mt-8" : ""}`}>
          <img
            src={`/adventures/atlanta/${photo}`}
            alt={`Atlanta memory ${index + 1}`}
            className="aspect-[3/4] w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
      ))}
    </div>

    <div className="min-w-0 md:px-6">
      <p className="font-serif text-4xl italic leading-tight text-[#526452]">
        For a little while, the world was one big celebration.
      </p>

      <div className="my-8 h-px w-16 bg-[#8d7864]" />

      <p className="text-base leading-loose opacity-75">
        Twenty-three people, one house, and seven days
        together in Atlanta. It was everything we loved
        about the life we had built. The laughter, the
        chaos, the friendships, and the memories that
        seemed to never end.
      </p>

      <p className="mt-5 text-base leading-loose opacity-75">
        We had surrounded ourselves with people who
        became such a big part of our lives. Some of
        those memories will always be among our favorites.
      </p>

      <p className="mt-5 text-base leading-loose opacity-75">
        But somewhere along the way, our perspective
        began to change. The constant partying and the
        intensity of the life around us started to feel
        overwhelming. We began wondering what else
        life could look like.
      </p>

      <p className="mt-5 text-base leading-loose opacity-75">
        We wanted something more peaceful. Something
        more meaningful. A life where we could grow
        together without losing ourselves along the way.
      </p>

      <p className="mt-8 font-serif text-3xl italic text-[#526452]">
        We loved the memories. We just knew it was
        time for something new.
      </p>
    </div>
  </div>

  <div className="mt-16 text-center">
    <p className="font-serif text-3xl italic text-[#526452]">
      Some chapters change the way you see the world.
    </p>
    <p className="mt-4 text-xs uppercase tracking-[0.3em] text-[#8d7864]">
      Atlanta · Chapter 04
    </p>
  </div>

</article>

<article id="paradise-found" className="mt-24 min-w-0 border-t border-[#8d7864]/20 pt-24">

  <div className="mb-12 text-center">
    <p className="text-xs uppercase tracking-[0.3em] text-[#8d7864]">
      Chapter Five
    </p>

    <h3 className="mt-5 font-serif text-5xl md:text-7xl">
      Paradise Found.
    </h3>

    <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#526452]">
      Oʻahu, Hawaii
    </p>
  </div>

  <div className="grid items-center gap-12 md:grid-cols-2">

    <div className="relative min-w-0 overflow-hidden">
      <img
        src="/adventures/hawaii/20261107_144842_de2e8143.jpeg"
        alt="Together overlooking the waters of Hawaii"
        className="aspect-[3/4] w-full object-cover"
      />

      <span className="absolute bottom-6 left-8 font-serif text-8xl text-white drop-shadow-lg">
        05
      </span>
    </div>

    <div className="min-w-0 md:px-6">

      <p className="font-serif text-4xl italic leading-tight text-[#526452]">
        Nine days that changed our lives forever.
      </p>

      <div className="my-8 h-px w-16 bg-[#8d7864]" />

      <p className="text-base leading-loose opacity-75">
        After everything we had experienced together,
        we decided to take one more vacation. But this
        time, we weren&apos;t just looking for another
        adventure. We were looking for somewhere we
        could imagine calling home.
      </p>

      <p className="mt-5 text-base leading-loose opacity-75">
        From the moment we arrived in Hawaii, something
        felt different. The ocean, the mountains, the
        sunsets, and the feeling of being so far away
        from everything we had known.
      </p>

      <p className="mt-5 text-base leading-loose opacity-75">
        Somewhere between exploring the island and
        falling in love with our surroundings, I
        decided there was something else I wanted
        to make official.
      </p>

      <p className="mt-8 font-serif text-3xl italic text-[#526452]">
        I wanted forever with him.
      </p>

    </div>
  </div>

  <div className="my-16 bg-[#f6f3eb] px-6 py-16 text-center md:px-16">

    <p className="text-xs uppercase tracking-[0.3em] text-[#8d7864]">
      The proposal
    </p>

    <h4 className="mt-6 font-serif text-4xl md:text-6xl">
      Before the sun came up.
    </h4>

    <div className="mx-auto my-8 h-px w-16 bg-[#8d7864]" />

    <div className="mx-auto max-w-2xl">

      <p className="text-lg leading-loose opacity-75">
        We were out enjoying dinner when I told Hunter
        I needed to use the restroom. With a little
        help from our friend keeping him distracted,
        I slipped away to buy the ring.
      </p>

      <p className="mt-6 text-lg leading-loose opacity-75">
        The next morning, I woke up three hours early.
        I wanted everything to be perfect. When it was
        finally time, I woke him up and took him down
        to Waikiki Beach to watch the sunrise.
      </p>

      <p className="mt-6 text-lg leading-loose opacity-75">
        There, with the ocean beside us and the sun
        beginning to rise, I asked him to spend the
        rest of his life with me.
      </p>

      <p className="my-12 font-serif text-6xl italic text-[#526452] md:text-8xl">
        He said yes.
      </p>

      <p className="text-lg leading-loose opacity-75">
        We came to Hawaii wondering what our future
        might look like. We left knowing who we wanted
        to spend it with, and where we hoped that
        future would begin.
      </p>

    </div>
  </div>

  <div className="grid min-w-0 grid-cols-2 gap-4 md:grid-cols-3">
    {["20261107_141116_3d07a424.jpeg", "20261109_123748_4741d24c.jpeg", "IMG_0180.jpeg", "IMG_0335.jpeg", "IMG_1608.jpeg", "IMG_1931.jpeg"].map((photo, index) => (
      <div key={photo} className="min-w-0 overflow-hidden">
        <img
          src={`/adventures/hawaii/${photo}`}
          alt={`Our first Hawaii adventure ${index + 1}`}
          className="aspect-[4/5] w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
    ))}
  </div>

  <div className="mt-16 text-center">
    <p className="font-serif text-3xl italic text-[#526452]">
      We found paradise. And a reason to return.
    </p>

    <p className="mt-4 text-xs uppercase tracking-[0.3em] text-[#8d7864]">
      Hawaii · Chapter 05
    </p>
  </div>

</article>





        </div>
      
        <article id="cruises" className="mx-auto mt-24 w-full max-w-6xl border-t border-[#8d7864]/20 pt-24">

          <div className="mb-12 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-[#8d7864]">
              Chapter Six
            </p>
            <h2 className="mt-6 font-serif text-5xl md:text-7xl">
              Between Two Worlds.
            </h2>
            <p className="mt-5 text-xs uppercase tracking-[0.25em] text-[#526452]">
              The Caribbean · 2026
            </p>
          </div>

          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <img
              src="/adventures/cruises/IMG_1936.jpeg"
              alt="Turquoise Caribbean waters"
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-6 left-8 font-serif text-7xl text-white">
              06
            </span>
          </div>

          <div className="my-12 grid grid-cols-2 divide-x divide-[#8d7864]/30 text-center">
            <div className="px-4">
              <p className="font-serif text-4xl text-[#526452] md:text-6xl">Nov 27</p>
              <p className="mt-3 text-xs uppercase tracking-widest">Departure</p>
            </div>
            <div className="px-4">
              <p className="font-serif text-4xl text-[#526452] md:text-6xl">Dec 05</p>
              <p className="mt-3 text-xs uppercase tracking-widest">Return to Miami</p>
            </div>
          </div>

          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-[#8d7864]">
              Cayman Islands · Jamaica · Bahamas
            </p>

            <p className="mt-8 text-lg leading-loose text-[#626459]">
              On November 27, we said goodbye to Florida and stepped aboard Virgin Voyages. Our belongings were packed, our decision was made, and somewhere beyond the horizon was the life we had been dreaming about.
            </p>

            <p className="mt-6 text-lg leading-loose text-[#626459]">
              For eight days, we explored the Caribbean, watched incredible shows, laughed, and enjoyed being together. For a little while, we existed somewhere between the life we were leaving behind and the one we were about to begin.
            </p>

            <p className="mt-6 text-lg leading-loose text-[#626459]">
              When we returned to Miami on December 5, we were not going home to Florida. We were heading toward a different kind of home. One we had chosen together.
            </p>

            <p className="mt-10 font-serif text-3xl italic text-[#526452]">
              Somewhere between goodbye and a new beginning.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3">
            {[
              "IMG_0339.jpeg",
              "IMG_0340.jpeg",
              "IMG_0341.jpeg",
              "IMG_0342.jpeg",
              "IMG_0343.jpeg",
              "IMG_1935.jpeg",
            ].map((photo) => (
              <div key={photo} className="aspect-[4/5] min-w-0 overflow-hidden">
                <img
                  src={`/adventures/cruises/${photo}`}
                  alt="Our Caribbean memories"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>

          <div className="mt-16 pb-8 text-center">
            <p className="font-serif text-3xl italic text-[#526452]">
              Our next destination was forever.
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.3em] text-[#8d7864]">
              The Caribbean · Chapter 06
            </p>
          </div>

        </article>

        <article id="our-forever" className="mt-24 w-full min-w-0 overflow-hidden bg-[#263e39] px-6 py-24 text-[#f6f3ea] md:px-12">

          <div className="mx-auto max-w-5xl">

            <div className="mb-12 text-center">
              <p className="text-xs uppercase tracking-[0.3em] text-[#c4b79f]">
                Chapter Seven
              </p>

              <h2 className="mt-6 font-serif text-5xl md:text-7xl">
                Our Forever Begins.
              </h2>

              <p className="mt-6 text-xs uppercase tracking-[0.25em] text-[#c4b79f]">
                Honolulu · Hawaii · Our Home
              </p>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src="/adventures/our-forever/IMG_2055.jpeg"
                alt="Our new life together in Hawaii"
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-6 left-8 font-serif text-7xl text-white">
                07
              </span>
            </div>

            <div className="mx-auto max-w-3xl py-16 text-center">

              <p className="font-serif text-3xl italic leading-relaxed md:text-4xl">
                We didn&apos;t just find paradise.
                We made it home.
              </p>

              <div className="mx-auto my-10 h-px w-20 bg-[#c4b79f]/50" />

              <p className="text-lg leading-loose text-[#f6f3ea]/80">
                After everything we had experienced, every place we had visited,
                and every version of ourselves we had outgrown, we finally
                decided to choose a different life.
              </p>

              <p className="mt-6 text-lg leading-loose text-[#f6f3ea]/80">
                We left behind the familiar, packed our belongings, and
                traveled thousands of miles to a little island in the
                middle of the Pacific. Not because we had everything
                figured out, but because we knew we wanted to figure
                it out together.
              </p>

              <p className="mt-6 text-lg leading-loose text-[#f6f3ea]/80">
                Today, we are husbands. Hawaii is our home.
                We are building new friendships, creating new traditions,
                and discovering what life can be when we give ourselves
                the freedom to start again.
              </p>

              <p className="mt-6 text-lg leading-loose text-[#f6f3ea]/80">
                We will always carry the memories of the people,
                places, and adventures that brought us here.
                They are part of our story, even as we begin
                writing something entirely new.
              </p>

            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {["C3C17590-BAAC-4F7C-ABD5-E02C947DF1CB.png", "IMG_1995.jpeg", "IMG_2002.jpeg", "IMG_2003.jpeg", "IMG_2053.jpeg", "IMG_2056.jpeg"].map((photo) => (
                <div key={photo} className="aspect-[4/5] min-w-0 overflow-hidden">
                  <img
                    src={`/adventures/our-forever/${photo}`}
                    alt="Making memories in our new home"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>

            
          <div id="rainforest" className="min-w-0 pt-24 pb-16">

            <div className="mx-auto max-w-3xl text-center pb-12">
              <p className="text-xs uppercase tracking-[0.3em] text-[#c4b79f]">
                Chapter VII
              </p>

              <h2 className="mt-6 font-serif text-5xl leading-tight md:text-7xl">
                Into the Wild.
              </h2>

              <p className="mt-5 text-xs uppercase tracking-widest text-[#c4b79f]">
                Mānoa Falls, Oʻahu — December 2026
              </p>

              <p className="mt-8 font-serif text-2xl italic">
                Our forever is becoming an adventure.
              </p>

              <p className="mt-8 text-lg leading-loose text-[#f6f3ea]/75">
                Trading city streets for muddy trails, towering
                trees and waterfalls tucked away in the Hawaiian
                rainforest. There is an entire island waiting
                for us to explore, and we are finally taking
                the time to experience it together.
              </p>

              <p className="mt-6 text-lg leading-loose text-[#f6f3ea]/75">
                More adventures, more laughter, more time together.
                This is the life we want to live.
              </p>
            </div>

            <div className="mx-auto mb-6 max-w-2xl overflow-hidden">
              <img
                src="/adventures/rainforest/IMG_2106.jpeg"
                alt="A kiss beneath the Hawaiian waterfall"
                loading="lazy"
                className="block h-auto w-full"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {[
                "IMG_2103.jpeg",
                "IMG_2099.jpeg",
                "IMG_2095.jpeg",
                "IMG_2092.jpeg",
                "IMG_2089.jpeg",
                "IMG_2085.jpeg",
                "IMG_2082.jpeg",
                "IMG_2076.jpeg",
                "IMG_2078.jpeg"
              ].map((photo) => (
                <div
                  key={photo}
                  className="aspect-[4/5] min-w-0 overflow-hidden"
                >
                  <img
                    src={`/adventures/rainforest/${photo}`}
                    alt="Adventures through the Hawaiian rainforest"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    style={{
                      imageOrientation: "from-image",
                      transform: photo === "IMG_2085.jpeg"
                        ? "rotate(90deg) scale(1.25)"
                        : ["IMG_2082.jpeg", "IMG_2076.jpeg", "IMG_2078.jpeg"].includes(photo)
                        ? "rotate(-90deg) scale(1.25)"
                        : undefined
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="mx-auto mt-16 max-w-3xl text-center">
              <p className="font-serif text-3xl italic md:text-4xl">
                Wherever life takes us, we go together.
              </p>
            </div>

          </div>

<div className="mx-auto max-w-3xl pb-6 pt-20 text-center">

              <p className="text-xs uppercase tracking-[0.3em] text-[#c4b79f]">
                To be continued
              </p>

              <h3 className="mt-8 font-serif text-4xl italic leading-tight md:text-6xl">
                And this is only the beginning.
              </h3>

              <p className="mt-8 text-lg leading-loose text-[#f6f3ea]/75">
                More sunsets. More adventures. More laughter.
                More ordinary mornings beside my favorite person.
                A lifetime of memories still waiting to be made.
              </p>

              <div className="mx-auto my-12 h-px w-20 bg-[#c4b79f]/50" />

              <p className="font-serif text-3xl">
                From Florida to Forever.
              </p>

              <p className="mt-5 text-xs uppercase tracking-[0.3em] text-[#c4b79f]">
                Florida · Hawaii · Forever
              </p>

            </div>

          </div>

        </article>
</section>

      <MemoryGallery photos={galleryPhotos} />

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

    
      <a
        href="/storybook"
        className="fixed bottom-5 right-5 z-50 rounded-full bg-[#263e39] px-5 py-3 text-sm text-white shadow-xl"
        style={{ bottom: "max(20px, env(safe-area-inset-bottom))" }}
      >
        ← Return to Our Story
      </a>
</main>
  );
}
