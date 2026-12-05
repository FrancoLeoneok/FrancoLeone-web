const content = {
  es: {
    eyebrow: 'Desarrollo de software · Datos · Inteligencia artificial',
    description:
      'Estudiante avanzado de Desarrollo de Software, con experiencia en soporte técnico, SQL, Python y automatización.',
    projectLink: 'Ver proyectos',
    contactLink: 'Contacto',
  },
  en: {
    eyebrow: 'Software development · Data · Artificial intelligence',
    description:
      'Advanced Software Development student with experience in technical support, SQL, Python, and automation.',
    projectLink: 'View projects',
    contactLink: 'Contact',
  },
}

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/FrancoLeoneok',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.7.08-.69.08-.69 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.21.43-2.2 1.15-2.97-.12-.28-.5-1.4.11-2.92 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.52.23 2.64.11 2.92.72.77 1.15 1.76 1.15 2.97 0 4.27-2.6 5.21-5.08 5.49.4.35.75 1.02.75 2.06v3.12c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/franco-leone-b821b634a/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.96V9h2.97v9.45ZM6.45 7.71a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12 10.74h-2.96v-4.6c0-1.1-.02-2.52-1.54-2.52-1.55 0-1.79 1.2-1.79 2.44v4.68H9.2V9h2.84v1.29h.04c.4-.74 1.36-1.52 2.8-1.52 3 0 3.57 1.97 3.57 4.53v5.15Z" />
      </svg>
    ),
  },
  {
    label: 'Reddit',
    href: 'https://www.reddit.com/user/FLdds/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14.4 3.3a1.7 1.7 0 1 1 2.91 1.2l-.03.03.61 2.85a8.8 8.8 0 0 1 3.06 1.5 1.9 1.9 0 1 1-1.13 1.28 7.07 7.07 0 0 0-1.74-.94c.25.56.39 1.18.39 1.83 0 3.25-2.88 5.88-6.44 5.88s-6.44-2.63-6.44-5.88c0-.65.14-1.27.39-1.83a7.07 7.07 0 0 0-1.74.94 1.9 1.9 0 1 1-1.13-1.28 8.8 8.8 0 0 1 3.06-1.5l.61-2.85a1.7 1.7 0 0 1 2.73 1.15c.8-.16 1.65-.25 2.52-.25.61 0 1.21.05 1.79.15l-.41-1.91a1.7 1.7 0 0 1-.99-.37Zm-4.9 8.64a1.07 1.07 0 1 0 0 2.14 1.07 1.07 0 0 0 0-2.14Zm5 3.68a3.62 3.62 0 0 1-5 0 .55.55 0 0 0-.78.78 4.72 4.72 0 0 0 6.56 0 .55.55 0 0 0-.78-.78Zm.07-3.68a1.07 1.07 0 1 0 0 2.14 1.07 1.07 0 0 0 0-2.14Z" />
      </svg>
    ),
  },
]

function Hero({ language = 'es' }) {
  const text = content[language === 'en' ? 'en' : 'es']

  return (
    <div className="px-5 sm:px-10">
      <section
        className="flex min-h-[min(78svh,680px)] flex-col items-center justify-center py-16 text-center sm:py-20"
        aria-labelledby="hero-title"
      >
        <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d6b66f] sm:text-xs">
          {text.eyebrow}
        </p>
        <h1
          className="m-0 max-w-[950px] text-[clamp(3.25rem,10vw,6.6rem)] font-bold leading-[0.98] tracking-[-0.065em] text-[#f3f0e8]"
          id="hero-title"
        >
          Franco Lopez Leone
        </h1>
        <p className="mt-6 max-w-[620px] text-base leading-7 text-[#b8b2a8] sm:text-lg sm:leading-8">
          {text.description}
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            className="inline-flex items-center gap-2 rounded-sm bg-[#d6b66f] px-5 py-3 text-sm font-semibold text-[#171717] no-underline transition-colors hover:bg-[#e2c783] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 motion-reduce:transition-none"
            href="#projects"
          >
            <svg
              className="size-4"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 12h14m-6-6 6 6-6 6"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
            </svg>
            {text.projectLink}
          </a>
          <a
            className="inline-flex items-center gap-2 rounded-sm border border-[#302d28] px-5 py-3 text-sm font-semibold text-[#f3f0e8] no-underline transition-colors hover:border-[#5b503b] hover:text-[#d6b66f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 motion-reduce:transition-none"
            href="#contact"
          >
            {text.contactLink}
          </a>
        </div>
        <ul className="mt-7 flex items-center justify-center gap-3">
          {socialLinks.map(({ label, href, icon }) => (
            <li key={label}>
              <a
                className="flex size-11 items-center justify-center rounded-sm border border-[#302d28] text-[#d6b66f] transition-colors hover:border-[#5b503b] hover:bg-[#191817] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 motion-reduce:transition-none"
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
              >
                <span className="size-4">{icon}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default Hero
