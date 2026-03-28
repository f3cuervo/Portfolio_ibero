import { useState } from 'react'

const navLinks = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Skills', href: '#skills' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-surface)]/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#hero" className="flex items-center gap-2 text-[var(--color-text-heading)] no-underline">
          <span className="text-2xl font-bold tracking-tight">
            <span className="text-[var(--color-accent)]">&lt;</span>
            JFL
            <span className="text-[var(--color-accent)]"> /&gt;</span>
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="text-sm font-medium text-[var(--color-text-body)] transition-colors duration-200 hover:text-[var(--color-accent)] no-underline"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 bg-transparent border-none cursor-pointer p-1"
          aria-label="Abrir menú"
        >
          <span className={`block h-0.5 w-6 bg-[var(--color-text-heading)] transition-transform duration-300 ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-[var(--color-text-heading)] transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-[var(--color-text-heading)] transition-transform duration-300 ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <ul className="md:hidden flex flex-col items-center gap-4 pb-6 list-none m-0 p-0 border-t border-[var(--color-border)]">
          {navLinks.map(({ label, href }) => (
            <li key={href} className="pt-4 first:pt-6">
              <a
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-base font-medium text-[var(--color-text-body)] hover:text-[var(--color-accent)] no-underline"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
