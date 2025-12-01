// src/components/layout/Footer.tsx
export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-background px-6 py-4">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <p>
          © {currentYear}{' '}
          <a
            href="https://www.soomaworks.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            Sooma Works
          </a>
          . Todos los derechos reservados.
        </p>
        <p>
          Sooma Flow - Gestión de empresas - v0.1.0
        </p>
      </div>
    </footer>
  )
}
