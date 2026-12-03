const content = {
  es: {
    eyebrow: 'Sobre mí',
    title: 'Perfil profesional',
    description:
      'Soy estudiante avanzado de la Tecnicatura Superior en Desarrollo de Software. Tengo experiencia práctica en soporte técnico, diagnóstico de incidencias, documentación de procesos y atención a usuarios. Me interesan la consultoría técnica, la resolución de problemas complejos y la optimización de servicios e integraciones. Me caracterizan el pensamiento analítico, la atención al detalle, la comunicación efectiva y la adaptación al trabajo en equipo remoto.',
  },
  en: {
    eyebrow: 'About me',
    title: 'Professional profile',
    description:
      'I am an advanced student in a Higher Technical Degree in Software Development. I have hands-on experience in technical support, incident diagnosis, process documentation, and user assistance. I am interested in technical consulting, solving complex problems, and improving services and integrations. I bring analytical thinking, attention to detail, effective communication, and adaptability to remote teamwork.',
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
        <p className="mt-6 max-w-[700px] text-sm leading-7 text-[#b8b2a8] sm:ml-[calc(12rem+2.5rem)] sm:text-base">
          {text.description}
        </p>
      </div>
    </section>
  )
}

export default About
