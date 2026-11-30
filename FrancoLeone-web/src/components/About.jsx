const content = {
  es: {
    eyebrow: 'Sobre mí',
    title: 'Un poco sobre mí',
  },
  en: {
    eyebrow: 'About me',
    title: 'A little about me',
  },
}

function About({ language = 'es' }) {
  const text = content[language === 'en' ? 'en' : 'es']

  return (
    <section
      className="scroll-mt-24 border-t border-[#302d28] px-5 py-14 sm:px-10 sm:py-16"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="mx-auto w-full max-w-[980px]">
        <p className="mb-2 text-left text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d6b66f] sm:text-xs">
          {text.eyebrow}
        </p>
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-center sm:gap-10">
          <img
            className="size-40 shrink-0 rounded-full border border-[#4a4030] object-cover object-center sm:size-48"
            src="/franco-leone.png"
            alt="Franco López Leone"
            loading="lazy"
          />
          <h2
            className="m-0 text-center text-2xl font-medium tracking-[-0.035em] text-[#f3f0e8] sm:text-left sm:text-[28px]"
            id="about-title"
          >
            {text.title}
          </h2>
        </div>
      </div>
    </section>
  )
}

export default About
