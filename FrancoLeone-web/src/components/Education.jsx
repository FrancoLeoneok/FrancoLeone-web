const content = {
  es: {
    eyebrow: 'Formación',
    title: 'Educación e idiomas',
    educationHeading: 'Educación',
    languagesHeading: 'Idiomas y modalidad de trabajo',
    studies: [
      {
        title: 'Tecnicatura Superior en Desarrollo de Software',
        detail: '2.º año en curso · Instituto Tecnológico Río Cuarto',
        period: '2025 – Actualidad',
      },
      {
        title: 'Profesorado de Educación Física',
        detail: 'Cursado',
        period: '2021 – 2023',
      },
      {
        title: 'Licenciatura en Computación',
        detail: 'Estudios incompletos · Universidad Nacional de Río Cuarto',
        period: '2018 – 2019',
      },
    ],
    languages: [
      ['Español', 'Nativo'],
      ['Inglés', 'Lectura fluida y comunicación técnica oral y escrita'],
      ['Portugués', 'Lectura técnica básica'],
      ['Trabajo remoto', 'Buena predisposición para equipos remotos'],
    ],
  },
  en: {
    eyebrow: 'Education',
    title: 'Education and languages',
    educationHeading: 'Education',
    languagesHeading: 'Languages and work style',
    studies: [
      {
        title: 'Higher Technical Degree in Software Development',
        detail: 'Second year in progress · Instituto Tecnológico Río Cuarto',
        period: '2025 – Present',
      },
      {
        title: 'Physical Education Teacher Training',
        detail: 'Coursework',
        period: '2021 – 2023',
      },
      {
        title: 'Bachelor’s Degree in Computer Science',
        detail: 'Studies not completed · National University of Río Cuarto',
        period: '2018 – 2019',
      },
    ],
    languages: [
      ['Spanish', 'Native'],
      ['English', 'Fluent technical reading and written and verbal technical communication'],
      ['Portuguese', 'Basic technical reading'],
      ['Remote work', 'Well suited to working with remote teams'],
    ],
  },
}

function Education({ language = 'es' }) {
  const text = content[language === 'en' ? 'en' : 'es']

  return (
    <section
      className="scroll-mt-24 border-t border-[#302d28] px-5 py-14 sm:px-10 sm:py-16"
      id="education"
      aria-labelledby="education-title"
    >
      <div className="mx-auto w-full max-w-[980px] text-left">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d6b66f] sm:text-xs">
          {text.eyebrow}
        </p>
        <h2
          className="m-0 text-2xl font-medium tracking-[-0.035em] text-[#f3f0e8] sm:text-[28px]"
          id="education-title"
        >
          {text.title}
        </h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="mb-4 text-base font-semibold text-[#f3f0e8]">
              {text.educationHeading}
            </h3>
            <div className="space-y-3">
              {text.studies.map((study) => (
                <article
                  className="rounded-xl border border-[#302d28] bg-[#151515] p-4"
                  key={study.title}
                >
                  <h4 className="m-0 text-sm font-semibold text-[#f3f0e8]">
                    {study.title}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-[#b8b2a8]">
                    {study.detail}
                  </p>
                  <p className="mt-2 text-xs text-[#d6b66f]">{study.period}</p>
                </article>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-4 text-base font-semibold text-[#f3f0e8]">
              {text.languagesHeading}
            </h3>
            <dl className="divide-y divide-[#302d28] rounded-xl border border-[#302d28] bg-[#151515] px-4">
              {text.languages.map(([languageName, level]) => (
                <div
                  className="py-3 sm:flex sm:items-start sm:justify-between sm:gap-4"
                  key={languageName}
                >
                  <dt className="text-sm font-medium text-[#f3f0e8]">
                    {languageName}
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-[#b8b2a8] sm:mt-0 sm:text-right">
                    {level}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
