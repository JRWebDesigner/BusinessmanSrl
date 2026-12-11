import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link href="/#inicio" aria-label="Businessman Advisor, volver al inicio">
        <img src="/logo.png" alt="Businessman Advisor" />
      </Link>
      <span>© {new Date().getFullYear()} Businessman Advisor</span>
      <Link href="/contacto">Contacto</Link>
      <Link href="/#inicio">Volver arriba ↑</Link>
    </footer>
  )
}
