"use client";

const features = [
  {
    number: "01",
    title: "Trusted by Thousands",
    text: "Created for those who appreciate fragrances that feel distinctive, refined and unforgettable.",
  },
  {
    number: "02",
    title: "Rooted in Originality",
    text: "Every Stygian fragrance is designed with its own identity, character and story.",
  },
  {
    number: "03",
    title: "Crafted, Not Copied",
    text: "We focus on creating an experience that feels authentic rather than following the ordinary.",
  },
  {
    number: "04",
    title: "Super Long-Lasting",
    text: "Carefully selected fragrance compositions made to stay with you throughout the day.",
  },
];

export default function FounderVision() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      {/* =================================
          HEADING
      ================================= */}
      <div className="mx-auto max-w-7xl text-center">
        <p className="mb-3 text-[9px] uppercase tracking-[0.4em] text-black/40">
          The Story Behind Stygian
        </p>

        <h2 className="font-[var(--font-cormorant)] text-4xl text-black sm:text-5xl lg:text-6xl">
          Founder&apos;s Vision
        </h2>
      </div>

      {/* =================================
          IMAGES + STORY
      ================================= */}
      <div className="mx-auto mt-14 grid max-w-7xl grid-cols-1 gap-5 md:grid-cols-2 lg:mt-20">
        {/* LEFT IMAGE */}
        <div className="group overflow-hidden">
          <img
            src="/image/founder/founder-1.jpg"
            alt="Stygian founder vision"
            className="h-[420px] w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03] sm:h-[520px] lg:h-[650px]"
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col justify-between">
          {/* SECOND IMAGE */}
          <div className="group overflow-hidden">
            <img
              src="/image/founder/founder-2.jpg"
              alt="Stygian fragrance craftsmanship"
              className="h-[300px] w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03] sm:h-[360px] lg:h-[420px]"
            />
          </div>

          {/* STORY */}
          <div className="px-1 pt-10 lg:px-8 lg:pt-12">
            <p className="max-w-xl font-[var(--font-cormorant)] text-2xl leading-relaxed text-black sm:text-3xl">
              Stygian was created with one simple vision — to make fragrance
              feel personal, memorable and truly distinctive.
            </p>

            <p className="mt-6 max-w-lg text-xs leading-7 text-black/50">
              We believe a fragrance is more than a scent. It becomes part of
              your presence, your memories and the moments people remember about
              you.
            </p>
          </div>
        </div>
      </div>

      {/* =================================
          FEATURES
      ================================= */}
      <div className="mx-auto mt-20 grid max-w-7xl grid-cols-1 border-t border-black/10 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
        {features.map((feature) => (
          <div
            key={feature.number}
            className="group border-b border-black/10 px-5 py-8 transition-all duration-500 hover:bg-[#f7f7f5] sm:border-r lg:border-b-0 lg:px-7"
          >
            <span className="text-[9px] tracking-[0.2em] text-black/35">
              {feature.number}
            </span>

            <h3 className="mt-5 font-[var(--font-cormorant)] text-2xl text-black">
              {feature.title}
            </h3>

            <p className="mt-4 text-[11px] leading-6 text-black/45">
              {feature.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
