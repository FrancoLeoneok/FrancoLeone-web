const content = {
  es: {
    eyebrow: 'Contacto',
    title: 'Hablemos',
    message:
      '¿Tenés una consulta o una propuesta? Podés escribirme por correo.',
    emailLabel: 'Enviar un correo',
    locationLabel: 'Ubicación',
    location: 'Río Cuarto, Córdoba, Argentina',
  },
  en: {
    eyebrow: 'Contact',
    title: "Let's talk",
    message: 'Have a question or an opportunity? Feel free to email me.',
    emailLabel: 'Send an email',
    locationLabel: 'Location',
    location: 'Río Cuarto, Córdoba, Argentina',
  },
}

function Contact({ language = 'es' }) {
  const text = content[language === 'en' ? 'en' : 'es']

  return (
    <section
      className="scroll-mt-24 border-t border-[#302d28] px-5 py-14 sm:px-10 sm:py-16"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="mx-auto w-full max-w-[980px] text-left">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d6b66f] sm:text-xs">
          {text.eyebrow}
        </p>
        <h2
          className="m-0 text-2xl font-medium tracking-[-0.035em] text-[#f3f0e8] sm:text-[28px]"
          id="contact-title"
        >
          {text.title}
        </h2>
        <p className="mt-4 text-sm leading-6 text-[#b8b2a8]">{text.message}</p>
        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10">
          <a
            className="w-fit rounded-md bg-[#d6b66f] px-4 py-2.5 text-sm font-semibold text-[#171717] no-underline transition-colors hover:bg-[#e2c783] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 motion-reduce:transition-none"
            href="mailto:francolopezleone@gmail.com"
          >
            {text.emailLabel}
          </a>
          <p className="text-sm text-[#b8b2a8]">
            <span className="mr-2 font-medium text-[#f3f0e8]">
              {text.locationLabel}:
            </span>
            {text.location}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contact
