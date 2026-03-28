export default function Experience() {
  return (
    <section
      id="experiencia"
      className="border-t border-[var(--color-border)] px-6 py-24"
    >
      <div className="mx-auto max-w-4xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)]">
          Trayectoria
        </p>
        <h2 className="mb-8 text-3xl font-bold tracking-tight text-[var(--color-text-heading)] md:text-4xl">
          Experiencia
        </h2>

        <div className="relative border-l-2 border-[var(--color-accent-border)] pl-8">
          {/* Timeline dot */}
          <span className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-surface)]" />

          <p className="text-sm font-medium text-[var(--color-accent)]">
            4 años de experiencia
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-text-body)] md:text-lg">
            Trayectoria desde mantenimiento de sistemas antiguos hasta la creación
            de aplicaciones profesionales desde cero bajo altos estándares de
            seguridad. Apasionado por escribir código limpio, eficiente y
            escalable que resuelva problemas reales.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { number: '4+', label: 'Años de experiencia' },
              { number: '10+', label: 'Proyectos entregados' },
              { number: '100%', label: 'Compromiso' },
            ].map(({ number, label }) => (
              <div
                key={label}
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-accent-bg)] px-6 py-5 text-center"
              >
                <p className="text-2xl font-bold text-[var(--color-accent)]">
                  {number}
                </p>
                <p className="mt-1 text-sm text-[var(--color-text-body)]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
