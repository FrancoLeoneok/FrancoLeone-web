const content = {
  es: {
    eyebrow: 'Stack',
    title: 'Con qué trabajo',
    groups: [
      {
        title: 'Consultoría técnica y datos',
        items: ['SQL', 'MySQL', 'SQL Server', 'CSV', 'XML', 'JSON'],
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <ellipse cx="12" cy="5" rx="8" ry="3" />
            <path d="M4 5v7c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 12v7c0 1.66 3.58 3 8 3s8-1.34 8-3v-7" />
          </svg>
        ),
      },
      {
        title: 'Desarrollo y herramientas SaaS',
        items: [
          'Python',
          'JavaScript',
          'React',
          'HTML5',
          'CSS3',
          'Git',
          'GitHub',
          'Jira',
          'Trello',
        ],
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14" />
          </svg>
        ),
      },
      {
        title: 'Automatización e inteligencia artificial',
        items: ['Automatización', 'IA generativa', 'Agentes de IA', 'AWS', 'Kiro'],
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2L12 3Z" />
            <path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
          </svg>
        ),
      },
    ],
  },
  en: {
    eyebrow: 'Stack',
    title: 'What I work with',
    groups: [
      {
        title: 'Technical consulting and data',
        items: ['SQL', 'MySQL', 'SQL Server', 'CSV', 'XML', 'JSON'],
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <ellipse cx="12" cy="5" rx="8" ry="3" />
            <path d="M4 5v7c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 12v7c0 1.66 3.58 3 8 3s8-1.34 8-3v-7" />
          </svg>
        ),
      },
      {
        title: 'Development and SaaS tools',
        items: [
          'Python',
          'JavaScript',
          'React',
          'HTML5',
          'CSS3',
          'Git',
          'GitHub',
          'Jira',
          'Trello',
        ],
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14" />
          </svg>
        ),
      },
      {
        title: 'Automation and artificial intelligence',
        items: ['Automation', 'Generative AI', 'AI agents', 'AWS', 'Kiro'],
        icon: (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2L12 3Z" />
            <path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
          </svg>
        ),
      },
    ],
  },
}

function Stack({ language = 'es' }) {
  const text = content[language === 'en' ? 'en' : 'es']

  return (
    <section
      className="scroll-mt-24 border-t border-[#302d28] bg-[#0d1015] px-5 py-14 sm:px-10 sm:py-16"
      id="stack"
      aria-labelledby="stack-title"
    >
      <div className="mx-auto w-full max-w-[980px] text-left">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8994a3] sm:text-xs">
          {text.eyebrow}
        </p>
        <h2
          className="m-0 text-3xl font-semibold tracking-[-0.05em] text-[#f3f4f6] sm:text-4xl"
          id="stack-title"
        >
          {text.title}
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {text.groups.map((group) => (
            <article
              className="rounded-sm border border-[#292d33] bg-[#111316] p-5"
              key={group.title}
            >
              <span className="mb-4 block size-5 text-[#8994a3] [&>svg]:size-full [&>svg]:stroke-current [&>svg]:stroke-[1.6] [&>svg]:stroke-linecap-round [&>svg]:stroke-linejoin-round">
                {group.icon}
              </span>
              <h3 className="m-0 text-base font-semibold leading-6 text-[#f3f4f6]">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-2 font-mono text-xs leading-5 text-[#aeb8c5]">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stack
