const content = {
  es: {
    eyebrow: 'Experiencia',
    title: 'Trayectoria profesional',
    roles: [
      {
        position: 'Mantenimiento y Soporte Técnico de PC',
        organization: 'Emprendimiento propio',
        period: '2024 – Actualidad',
        location: 'Río Cuarto',
        details: [
          'Diagnóstico informático, configuración de equipos y resolución de fallas de software y hardware.',
          'Documentación de soluciones, atención al cliente, análisis de requerimientos y elaboración de presupuestos.',
        ],
      },
      {
        position: 'Técnico de Laboratorio Informático',
        organization: 'Info LAB',
        period: '2018 – 2019',
        location: 'Río Cuarto',
        details: [
          'Instalación, configuración y validación de sistemas operativos, software empresarial y controladores.',
          'Soporte técnico, verificación de compatibilidad e integración de componentes informáticos.',
        ],
      },
      {
        position: 'Coordinación y Logística',
        organization: 'Escuela de Ciclismo Corcho Bike',
        period: '2019 – 2025',
        location: 'Río Cuarto',
        details: [
          'Coordinación operativa de grupos, resolución proactiva de inconvenientes y comunicación continua con usuarios.',
        ],
      },
    ],
  },
  en: {
    eyebrow: 'Experience',
    title: 'Professional journey',
    roles: [
      {
        position: 'PC Maintenance and Technical Support',
        organization: 'Self-employed',
        period: '2024 – Present',
        location: 'Río Cuarto',
        details: [
          'Computer diagnostics, equipment configuration, and software and hardware troubleshooting.',
          'Solution documentation, customer support, requirements analysis, and cost estimates.',
        ],
      },
      {
        position: 'Computer Lab Technician',
        organization: 'Info LAB',
        period: '2018 – 2019',
        location: 'Río Cuarto',
        details: [
          'Installed, configured, and validated operating systems, business software, and drivers.',
          'Provided technical support and checked compatibility and integration of computer components.',
        ],
      },
      {
        position: 'Coordination and Logistics',
        organization: 'Corcho Bike Cycling School',
        period: '2019 – 2025',
        location: 'Río Cuarto',
        details: [
          'Coordinated groups, proactively resolved issues, and maintained ongoing communication with participants.',
        ],
      },
    ],
  },
}

function Experience({ language = 'es' }) {
  const text = content[language === 'en' ? 'en' : 'es']

  return (
    <section
      className="scroll-mt-24 border-t border-[#302d28] px-5 py-14 sm:px-10 sm:py-16"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="mx-auto w-full max-w-[980px] text-left">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d6b66f] sm:text-xs">
          {text.eyebrow}
        </p>
        <h2
          className="m-0 text-2xl font-medium tracking-[-0.035em] text-[#f3f0e8] sm:text-[28px]"
          id="experience-title"
        >
          {text.title}
        </h2>
        <div className="mt-8 grid gap-4">
          {text.roles.map((role) => (
            <article
              className="rounded-xl border border-[#302d28] bg-[#151515] p-5 sm:p-6"
              key={`${role.position}-${role.period}`}
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:gap-6">
                <div>
                  <h3 className="m-0 text-base font-semibold text-[#f3f0e8]">
                    {role.position}
                  </h3>
                  <p className="mt-1 text-sm text-[#d6b66f]">
                    {role.organization}
                  </p>
                </div>
                <p className="shrink-0 text-xs text-[#b8b2a8] sm:text-right">
                  {role.period} · {role.location}
                </p>
              </div>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-[#b8b2a8] marker:text-[#d6b66f]">
                {role.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
