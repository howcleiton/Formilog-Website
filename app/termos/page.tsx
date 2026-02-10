"use client"

import React from "react"

import { motion } from "framer-motion"
import { ArrowLeft, FileText } from "lucide-react"
import Link from "next/link"

export default function TermosPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-4xl items-center gap-4 px-6 py-6">
          <Link
            href="/"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:text-primary"
            aria-label="Voltar ao inicio"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="font-heading text-xl font-bold text-foreground">Termos de Uso</h1>
              <p className="text-sm text-muted-foreground">Ultima atualizacao: 09/02/2026</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-4xl px-6 py-12"
      >
        <div className="prose-invert max-w-none space-y-8">
          <Section title="1. Aceitacao dos Termos">
            <p>
              Ao acessar e utilizar os servicos da Formilog, voce concorda em cumprir e estar vinculado
              aos presentes Termos de Uso. Se voce nao concordar com qualquer parte destes termos, nao
              devera utilizar nossos servicos.
            </p>
            <p>
              Reservamo-nos o direito de modificar estes termos a qualquer momento. As alteracoes
              entrarao em vigor imediatamente apos sua publicacao no site.
            </p>
          </Section>

          <Section title="2. Servicos Oferecidos">
            <p>
              A Formilog e uma plataforma de logistica urbana que oferece servicos de coleta e entrega
              em regioes especificas. Os servicos incluem:
            </p>
            <ul>
              <li>Solicitacao e agendamento de coletas</li>
              <li>Roteirizacao inteligente de entregas</li>
              <li>Rastreamento em tempo real</li>
              <li>Comprovante digital de entrega</li>
            </ul>
            <p>
              A disponibilidade dos servicos esta sujeita a area de cobertura da Formilog e pode ser
              alterada sem aviso previo.
            </p>
          </Section>

          <Section title="3. Responsabilidades do Usuario">
            <p>Ao utilizar nossos servicos, voce concorda em:</p>
            <ul>
              <li>Fornecer informacoes precisas e atualizadas</li>
              <li>Nao utilizar os servicos para fins ilegais ou nao autorizados</li>
              <li>Nao enviar materiais proibidos ou perigosos</li>
              <li>Respeitar os prazos e condicoes de coleta estabelecidos</li>
              <li>Embalar adequadamente os itens para transporte</li>
            </ul>
          </Section>

          <Section title="4. Limitacao de Responsabilidade">
            <p>
              A Formilog se esforca para fornecer servicos de alta qualidade, porem nao se
              responsabiliza por:
            </p>
            <ul>
              <li>Atrasos causados por condicoes climaticas adversas ou eventos de forca maior</li>
              <li>Danos a itens inadequadamente embalados</li>
              <li>Informacoes incorretas fornecidas pelo usuario</li>
              <li>Impossibilidade de acesso ao local de coleta ou entrega</li>
            </ul>
          </Section>

          <Section title="5. Disponibilidade do Site">
            <p>
              A Formilog busca manter o site disponivel de forma continua, porem nao se responsabiliza
              por eventuais indisponibilidades temporarias decorrentes de manutencao, falhas tecnicas ou
              fatores externos.
            </p>
          </Section>

          <Section title="6. Politica de Cancelamento">
            <p>
              Cancelamentos podem ser realizados mediante contato com nossa equipe de suporte. Politicas
              de reembolso serao aplicadas conforme o estagio do processo de entrega.
            </p>
          </Section>

          <Section title="7. Propriedade Intelectual">
            <p>
              Todo o conteudo presente na plataforma Formilog, incluindo textos, graficos, logotipos,
              icones e software, e de propriedade exclusiva da Formilog e esta protegido pelas leis de
              direitos autorais e propriedade intelectual.
            </p>
          </Section>

          <Section title="8. Lei Aplicavel">
            <p>
              Estes Termos de Uso sao regidos pelas leis da Republica Federativa do Brasil. Qualquer
              disputa sera submetida ao foro da comarca de Sao Paulo, SP.
            </p>
          </Section>

          <Section title="9. Contato">
            <p>Para duvidas sobre estes Termos de Uso, entre em contato conosco atraves de:</p>
            <ul>
              <li>E-mail: contato@formilog.com.br</li>
              <li>Telefone: (11) 9999-9999</li>
            </ul>
          </Section>
        </div>
      </motion.div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-6 md:p-8">
      <h2 className="mb-4 font-heading text-xl font-bold text-foreground">{title}</h2>
      <div className="space-y-3 text-sm leading-relaxed text-muted-foreground [&_ul]:ml-4 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_li]:text-muted-foreground">
        {children}
      </div>
    </div>
  )
}
