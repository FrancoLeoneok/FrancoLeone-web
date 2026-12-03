const content = {
  es: {
    eyebrow: 'Stack',
    title: 'Con qué trabajo',
    groups: [
      {
        title: 'Consultoría técnica y datos',
        description:
          'Configuración de software, diagnóstico y resolución de problemas, consultas SQL y validación de estructuras de datos.',
        items: ['SQL', 'MySQL', 'SQL Server', 'CSV', 'XML', 'JSON'],
      },
      {
        title: 'Desarrollo y herramientas SaaS',
        description:
          'Desarrollo web y colaboración con herramientas de control de versiones y gestión de proyectos.',
        items: ['Python', 'JavaScript', 'React', 'HTML5', 'CSS3', 'Git', 'GitHub', 'Jira', 'Trello'],
      },
      {
        title: 'Automatización e inteligencia artificial',
        description:
          'Optimización de procesos, flujos de trabajo digitales, IA generativa y agentes de IA aplicados a la productividad.',
        items: ['Automatización', 'IA generativa', 'Agentes de IA', 'AWS'],
      },
      {
        title: 'Metodologías y colaboración',
        description:
          'Documentación precisa, comunicación efectiva, gestión del tiempo y trabajo en equipo remoto.',
        items: ['Scrum', 'Kanban', 'Trabajo remoto', 'Español', 'Inglés técnico'],
      },
    ],
  },
  en: {
    eyebrow: 'Stack',
    title: 'What I work with',
    groups: [
      {
        title: 'Technical consulting and data',
        description:
          'Software configuration, troubleshooting, SQL queries, and data structure validation.',
        items: ['SQL', 'MySQL', 'SQL Server', 'CSV', 'XML', 'JSON'],
      },
      {
        title: 'Development and SaaS tools',
        description:
          'Web development and collaboration using version control and project management tools.',
        items: ['Python', 'JavaScript', 'React', 'HTML5', 'CSS3', 'Git', 'GitHub', 'Jira', 'Trello'],
      },
      {
        title: 'Automation and artificial intelligence',
        description:
          'Process improvement, digital workflows, generative AI, and AI agents for productivity.',
        items: ['Automation', 'Generative AI', 'AI agents', 'AWS'],
      },
      {
        title: 'Methods and collaboration',
        description:
          'Clear documentation, effective communication, time management, and remote teamwork.',
        items: ['Scrum', 'Kanban', 'Remote work', 'Spanish', 'Technical English'],
      },
    ],
  },
}

function Stack({ language = 'es' }) {
  const text = content[language === 'en' ? 'en' : 'es']

  return (
    <section
      className="scroll-mt-24 border-t border-[#302d28] px-5 py-14 sm:px-10 sm:py-16"
      id="stack"
      aria-labelledby="stack-title"
    >
      <div className="mx-auto w-full max-w-[980px] text-left">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d6b66f] sm:text-xs">
          {text.eyebrow}
        </p>
        <h2
          className="m-0 text-2xl font-medium tracking-[-0.035em] text-[#f3f0e8] sm:text-[28px]"
          id="stack-title"
        >
          {text.title}
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {text.groups.map((group) => (
            <article
              className="rounded-xl border border-[#302d28] bg-[#151515] p-5"
              key={group.title}
            >
              <h3 className="m-0 text-base font-semibold text-[#f3f0e8]">
                {group.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#b8b2a8]">
                {group.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    className="rounded-full border border-[#50452f] bg-[#211e18] px-3 py-1 text-xs text-[#e2d4b3]"
                    key={item}
                  >
                    {item}
                  </li>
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
