const categories = [
  {
    title: 'Frontend',
    items: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML/CSS'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express', 'Python', 'Java', 'REST APIs'],
  },
  {
    title: 'Bases de Datos',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis'],
  },
  {
    title: 'Arquitectura',
    items: ['Microservicios', 'CI/CD', 'Docker', 'Git/GitHub', 'AWS'],
  },
  {
    title: 'Herramientas de IA',
    description: 'Uso estratégico para aumentar la productividad',
    items: ['GitHub Copilot', 'ChatGPT', 'Cursor AI', 'Prompt Engineering'],
  },
]

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-[var(--color-border)] px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)]">
          Habilidades
        </p>
        <h2 className="mb-12 text-3xl font-bold tracking-tight text-[var(--color-text-heading)] md:text-4xl">
          Stack Tecnológico
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(({ title, description, items }) => (
            <div
              key={title}
              className="group rounded-xl border border-[var(--color-border)] p-6 transition-all duration-300 hover:border-[var(--color-accent-border)] hover:shadow-lg"
            >
              <h3 className="mb-1 text-lg font-semibold text-[var(--color-text-heading)]">
                {title}
              </h3>
              {description && (
                <p className="mb-3 text-xs text-[var(--color-accent)]">
                  {description}
                </p>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-[var(--color-accent-bg)] px-3 py-1 text-xs font-medium text-[var(--color-accent)] transition-colors duration-200 group-hover:bg-[var(--color-accent)] group-hover:text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
