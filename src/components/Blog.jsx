import { useState } from 'react'

const BLOG_POSTS = [
  {
    id: 1,
    titulo: 'El arte de escribir código limpio',
    extracto:
      'Cómo las buenas prácticas de desarrollo transforman equipos y proyectos enteros.',
    contenido_completo:
      'Escribir código limpio no es solo una preferencia estética, es una disciplina que impacta directamente la mantenibilidad, escalabilidad y colaboración en cualquier proyecto. A lo largo de mis años de experiencia, he aprendido que nombrar variables con intención, mantener funciones pequeñas y escribir pruebas no son lujos — son necesidades. Un código bien escrito es documentación viva que habla por sí misma. Equipos que adoptan estas prácticas reducen bugs, aceleran onboarding y entregan con mayor confianza. La clave está en la consistencia: no se trata de perfección, sino de mejorar cada commit.',
  },
  {
    id: 2,
    titulo: 'IA como copiloto: no como reemplazo',
    extracto:
      'Mi experiencia integrando herramientas de IA en el flujo de desarrollo diario.',
    contenido_completo:
      'Las herramientas de inteligencia artificial como GitHub Copilot y ChatGPT han transformado mi flujo de trabajo, pero no de la manera que muchos piensan. No reemplazan al desarrollador — lo potencian. Las uso para generar boilerplate, explorar soluciones alternativas y acelerar tareas repetitivas. Sin embargo, el criterio humano sigue siendo insustituible: la IA no entiende el contexto de negocio ni toma decisiones arquitectónicas. Mi enfoque es usarlas como un copiloto inteligente que me permite enfocar mi energía en lo que realmente importa: resolver problemas complejos y crear valor para el usuario.',
  },
  {
    id: 3,
    titulo: 'De sistemas antiguos a arquitecturas modernas',
    extracto:
      'Lecciones aprendidas migrando aplicaciones monolíticas a microservicios.',
    contenido_completo:
      'Migrar un sistema antiguo es una de las tareas más desafiantes en ingeniería de software. He tenido la oportunidad de liderar transiciones desde monolitos PHP a arquitecturas basadas en microservicios con Node.js y contenedores Docker. La lección más importante: nunca reescribas todo de golpe. La estrategia del "strangler fig pattern" permite reemplazar componentes gradualmente mientras el sistema sigue funcionando. Además, es crucial invertir en observabilidad desde el día uno — logs estructurados, métricas y alertas son tu red de seguridad. Cada migración exitosa empieza con entender profundamente el sistema existente antes de escribir una sola línea nueva.',
  },
]

export default function Blog() {
  const [activePost, setActivePost] = useState(null)

  if (activePost) {
    const post = BLOG_POSTS.find((p) => p.id === activePost)
    return (
      <section
        id="blog"
        className="border-t border-[var(--color-border)] px-6 py-24"
      >
        <div className="mx-auto max-w-3xl">
          <button
            onClick={() => setActivePost(null)}
            className="mb-8 flex items-center gap-2 border-none bg-transparent cursor-pointer text-sm font-medium text-[var(--color-accent)] transition-colors hover:opacity-80"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Volver al blog
          </button>

          <h2 className="mb-6 text-3xl font-bold tracking-tight text-[var(--color-text-heading)] md:text-4xl">
            {post.titulo}
          </h2>
          <p className="text-base leading-relaxed text-[var(--color-text-body)] md:text-lg">
            {post.contenido_completo}
          </p>
        </div>
      </section>
    )
  }

  return (
    <section
      id="blog"
      className="border-t border-[var(--color-border)] px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)]">
          Blog
        </p>
        <h2 className="mb-12 text-3xl font-bold tracking-tight text-[var(--color-text-heading)] md:text-4xl">
          Últimos artículos
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              onClick={() => setActivePost(post.id)}
              className="group cursor-pointer rounded-xl border border-[var(--color-border)] p-6 transition-all duration-300 hover:border-[var(--color-accent-border)] hover:shadow-lg"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-accent-bg)]">
                <svg className="h-5 w-5 text-[var(--color-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>

              <h3 className="mb-2 text-lg font-semibold text-[var(--color-text-heading)] group-hover:text-[var(--color-accent)] transition-colors duration-200">
                {post.titulo}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--color-text-body)]">
                {post.extracto}
              </p>

              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent)]">
                Leer más
                <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
