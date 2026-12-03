const content = {
  es: {
    eyebrow: 'Sobre mí',
    description:
      'Soy estudiante avanzado de Desarrollo de Software. Tengo experiencia en soporte técnico y me interesan la tecnología, la automatización y la resolución de problemas.',
  },
  en: {
    eyebrow: 'About me',
    description:
      'I am an advanced Software Development student with experience in technical support. I am interested in technology, automation, and problem-solving.',
  },
}

function About({ language = 'es' }) {
  const text = content[language === 'en' ? 'en' : 'es']

  return (
    <section
      className="scroll-mt-24 border-t border-[#302d28] px-5 pb-10 pt-12 sm:px-10 sm:pb-14 sm:pt-16"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="mx-auto flex w-full max-w-[980px] flex-col items-center gap-6 text-left sm:flex-row sm:gap-7">
        <img
          className="size-20 shrink-0 rounded-full border border-[#4a4030] object-cover object-center sm:size-24"
          src="/franco-leone.png"
          alt="Franco López Leone"
          loading="lazy"
        />
        <div>
          <p className="mb-2 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d6b66f] sm:text-left sm:text-xs">
          {text.eyebrow}
          </p>
          <h2 className="sr-only" id="about-title">
          {text.eyebrow}
          </h2>
          <p className="max-w-[620px] text-center text-sm leading-7 text-[#b8b2a8] sm:text-left sm:text-base">
          {text.description}
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
