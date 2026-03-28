export default function Hero() {
  return (
    <section
      id="hero"
      className="flex min-h-[85vh] flex-col items-center justify-center px-6 text-center"
    >
      <p className="mb-4 inline-block rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-bg)] px-4 py-1.5 text-sm font-medium text-[var(--color-accent)]">
        Desarrollador Fullstack
      </p>

      <h1 className="mx-auto max-w-3xl text-5xl font-bold leading-tight tracking-tight text-[var(--color-text-heading)] md:text-7xl">
        Juan Felipe{' '}
        <span className="text-[var(--color-accent)]">Laverde</span>
      </h1>

      <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-text-body)] md:text-xl">
        Construyendo código que genera sonrisas y soluciones que perduran.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <a
          href="#contacto"
          className="rounded-lg bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-white shadow-md transition-transform duration-200 hover:scale-105 no-underline"
        >
          Contáctame
        </a>
        <a
          href="#experiencia"
          className="rounded-lg border border-[var(--color-border)] bg-transparent px-6 py-3 text-sm font-semibold text-[var(--color-text-heading)] transition-colors duration-200 hover:border-[var(--color-accent)] no-underline"
        >
          Ver experiencia
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="mt-16 animate-bounce">
        <svg className="h-6 w-6 text-[var(--color-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
