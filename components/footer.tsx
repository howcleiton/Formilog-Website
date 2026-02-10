"use client"

import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M3 10L10 3L17 10L10 17Z" fill="hsl(216, 50%, 7%)" stroke="hsl(216, 50%, 7%)" strokeWidth="1.5" />
                  <path d="M7 10L10 7L13 10L10 13Z" fill="hsl(187, 100%, 50%)" />
                </svg>
              </div>
              <span className="font-heading text-lg font-bold text-foreground">
                FORMILOG
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Logistica urbana inteligente. Conectando coletas e entregas com
              tecnologia e eficiencia.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Navegacao</h4>
            <ul className="flex flex-col gap-2">
              {[
                { label: "Como Funciona", href: "#como-funciona" },
                { label: "Consultar CEP", href: "#consulta-cep" },
                { label: "Vantagens", href: "#vantagens" },
                { label: "Sobre", href: "#sobre" },
                { label: "Trabalhe Conosco", href: "/trabalhe-conosco" },
              ].map((link) => (
                <li key={link.href}>
                  {link.href.startsWith("/") ? (
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Areas Atendidas</h4>
            <ul className="flex flex-col gap-2">
              {[
                "Zona Sul de SP",
                "Santo Andre",
                "Sao Bernardo do Campo",
                "Sao Caetano do Sul",
                "Diadema",
                "Maua",
              ].map((area) => (
                <li key={area} className="text-sm text-muted-foreground">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Contato</h4>
            <ul className="flex flex-col gap-2">
              <li className="text-sm text-muted-foreground">contato@formilog.com.br</li>
              <li className="text-sm text-muted-foreground">Sao Paulo, SP - Brasil</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Formilog. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <Link href="/termos" className="text-sm text-muted-foreground transition-colors hover:text-primary">
              Termos de Uso
            </Link>
            <Link href="/privacidade" className="text-sm text-muted-foreground transition-colors hover:text-primary">
              Privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
