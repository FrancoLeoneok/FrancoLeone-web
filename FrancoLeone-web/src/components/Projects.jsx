const content = {
  es: {
    eyebrow: 'Proyectos y certificaciones',
    title: 'Inteligencia artificial y tecnología',
    items: [
      {
        title: 'Hackathon Kiro · Código Facilito & AWS',
        description:
          'Desarrollo de soluciones de software integrando agentes de inteligencia artificial en la nube para automatizar tareas.',
        type: 'Hackathon',
      },
      {
        title: 'Certificaciones en IA y gestión',
        description:
          'Career Essentials in Generative AI (Microsoft & LinkedIn), Cisco Meraki Ciberseguridad y Gestión de Proyectos (Junior Achievement).',
        type: 'Certificaciones',
      },
      {
        title: 'Proyectos académicos y personales',
        description:
          'Scripts en Python, consultas SQL y validación de formatos de datos para integraciones de software.',
        type: 'Desarrollo',
      },
    ],
  },
  en: {
    eyebrow: 'Projects and certifications',
    title: 'Artificial intelligence and technology',
    items: [
      {
        title: 'Kiro Hackathon · Código Facilito & AWS',
        description:
          'Built software solutions integrating cloud-based AI agents to automate tasks.',
        type: 'Hackathon',
      },
      {
        title: 'AI and project management certifications',
        description:
          'Career Essentials in Generative AI (Microsoft & LinkedIn), Cisco Meraki Cybersecurity, and Project Management (Junior Achievement).',
        type: 'Certifications',
      },
      {
        title: 'Academic and personal projects',
        description:
          'Python scripts, SQL queries, and data format validation for software integrations.',
        type: 'Development',
      },
    ],
  },
}

function Projects({ language = 'es' }) {
  const text = content[language === 'en' ? 'en' : 'es']

  return (
    <section
      className="scroll-mt-24 border-t border-[#302d28] px-5 py-14 sm:px-10 sm:py-16"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="mx-auto w-full max-w-[980px] text-left">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d6b66f] sm:text-xs">
          {text.eyebrow}
        </p>
        <h2
          className="m-0 text-2xl font-medium tracking-[-0.035em] text-[#f3f0e8] sm:text-[28px]"
          id="projects-title"
        >
          {text.title}
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {text.items.map((item) => (
            <article
              className="rounded-xl border border-[#302d28] bg-[#151515] p-5"
              key={item.title}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d6b66f]">
                {item.type}
              </p>
              <h3 className="mt-3 text-base font-semibold leading-6 text-[#f3f0e8]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#b8b2a8]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
