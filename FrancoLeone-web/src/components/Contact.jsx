import { useState } from 'react'

const content = {
  es: {
    eyebrow: 'Contacto',
    title: 'Escribime.',
    message:
      'Estoy en Río Cuarto, Argentina. Podés escribirme por consultas, propuestas o para hablar sobre tecnología y desarrollo.',
    emailLabel: 'Enviar email',
    copyEmail: 'Copiar email',
    copied: 'Email copiado',
    copyError: 'No se pudo copiar. Podés escribirme a francolopezleone@gmail.com.',
    location: 'Río Cuarto, Córdoba, Argentina',
    socialHeading: 'Redes',
  },
  en: {
    eyebrow: 'Contact',
    title: 'Get in touch.',
    message:
      'I am based in Río Cuarto, Argentina. Feel free to reach out about opportunities, questions, or technology and software development.',
    emailLabel: 'Send email',
    copyEmail: 'Copy email',
    copied: 'Email copied',
    copyError: 'Could not copy. You can email me at francolopezleone@gmail.com.',
    location: 'Río Cuarto, Córdoba, Argentina',
    socialHeading: 'Find me online',
  },
}

const email = 'francolopezleone@gmail.com'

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

function Contact({ language = 'es' }) {
  const text = content[language === 'en' ? 'en' : 'es']
  const [copyStatus, setCopyStatus] = useState('idle')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  return (
    <section
      className="scroll-mt-24 px-5 pb-14 pt-2 sm:px-10 sm:pb-16"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="mx-auto grid w-full max-w-[980px] gap-8 rounded-sm border border-[#302d28] bg-[#111213] p-6 text-left sm:p-8 md:grid-cols-2 md:gap-10">
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d6b66f] sm:text-xs">
            {text.eyebrow}
          </p>
          <h2
            className="m-0 text-3xl font-semibold tracking-[-0.05em] text-[#f3f0e8] sm:text-4xl"
            id="contact-title"
          >
            {text.title}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-[#b8b2a8]">
            {text.message}
          </p>
          <p className="mt-6 flex items-center gap-2 text-xs text-[#b8b2a8]">
            <svg
              className="size-4 text-[#d6b66f]"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" stroke="currentColor" />
              <path
                d="M12 7v5l3 2"
                stroke="currentColor"
                strokeLinecap="round"
              />
            </svg>
            UTC-3 · {text.location}
          </p>
        </div>
        <div className="flex flex-col justify-center">
          <div className="flex flex-wrap gap-3">
            <a
              className="inline-flex items-center gap-2 rounded-sm bg-[#d6b66f] px-4 py-3 text-sm font-semibold text-[#171717] no-underline transition-colors hover:bg-[#e2c783] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 motion-reduce:transition-none"
              href={`mailto:${email}`}
            >
              <svg
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="14"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="m4 7 8 6 8-6"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
              </svg>
              {text.emailLabel}
            </a>
            <button
              className="inline-flex items-center gap-2 rounded-sm border border-[#302d28] bg-transparent px-4 py-3 text-sm font-semibold text-[#f3f0e8] transition-colors hover:border-[#5b503b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 motion-reduce:transition-none"
              type="button"
              onClick={copyEmail}
            >
              <svg
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="8"
                  y="8"
                  width="12"
                  height="12"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
              </svg>
              {copyStatus === 'copied' ? text.copied : text.copyEmail}
            </button>
          </div>
          <p className="sr-only" aria-live="polite">
            {copyStatus === 'error' ? text.copyError : ''}
          </p>
          {copyStatus === 'error' && (
            <p className="mt-3 text-xs text-amber-200" role="status">
              {text.copyError}
            </p>
          )}
          <div className="mt-5 border-t border-[#302d28] pt-5">
            <p className="sr-only">{text.socialHeading}</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-4">
              {socialLinks.map(({ label, href, icon }) => (
                <li key={label}>
                  <a
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#b8b2a8] no-underline transition-colors hover:text-[#d6b66f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 motion-reduce:transition-none"
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="size-4">{icon}</span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
