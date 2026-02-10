"use client"

import React from "react"

import { motion } from "framer-motion"
import { ArrowLeft, Shield } from "lucide-react"
import Link from "next/link"

export default function PrivacidadePage() {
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
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="font-heading text-xl font-bold text-foreground">Politica de Privacidade</h1>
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
        <div className="mb-8 rounded-xl border border-primary/20 bg-primary/5 p-6">
          <p className="text-sm leading-relaxed text-muted-foreground">
            A Formilog respeita sua privacidade e esta comprometida em proteger seus dados pessoais.
            Esta Politica de Privacidade explica como coletamos, usamos, armazenamos e protegemos suas
            informacoes em conformidade com a Lei Geral de Protecao de Dados (LGPD - Lei n. 13.709/2018).
          </p>
        </div>

        <div className="space-y-8">
          <Section title="1. Dados Coletados">
            <p className="font-medium text-foreground">1.1. Dados Pessoais</p>
            <ul>
              <li>Nome completo</li>
              <li>CPF ou CNPJ</li>
              <li>E-mail</li>
              <li>Telefone / WhatsApp</li>
              <li>Endereco de coleta e entrega</li>
            </ul>
            <p className="mt-3 font-medium text-foreground">1.2. Dados de Navegacao</p>
            <ul>
              <li>Endereco IP</li>
              <li>Tipo de navegador</li>
              <li>Paginas acessadas</li>
              <li>Data e hora de acesso</li>
            </ul>
          </Section>

          <Section title="2. Finalidade do Uso dos Dados">
            <p>Utilizamos seus dados pessoais para:</p>
            <ul>
              <li>Processar e executar servicos de coleta e entrega</li>
              <li>Comunicar sobre o status dos pedidos</li>
              <li>Melhorar a experiencia do usuario na plataforma</li>
              <li>Enviar notificacoes sobre servicos e promocoes (com seu consentimento)</li>
              <li>Cumprir obrigacoes legais e regulatorias</li>
              <li>Prevenir fraudes e garantir a seguranca da plataforma</li>
            </ul>
          </Section>

          <Section title="3. Compartilhamento de Dados">
            <p>
              A Formilog nao vende, aluga ou comercializa seus dados pessoais. Podemos compartilhar
              suas informacoes apenas nas seguintes situacoes:
            </p>
            <ul>
              <li>Com prestadores de servicos que auxiliam em nossas operacoes</li>
              <li>Quando exigido por lei ou ordem judicial</li>
              <li>Com seu consentimento expresso</li>
              <li>Para protecao dos direitos e seguranca da Formilog e de terceiros</li>
            </ul>
          </Section>

          <Section title="4. Armazenamento e Seguranca">
            <p>Implementamos medidas tecnicas e organizacionais para proteger seus dados, incluindo:</p>
            <ul>
              <li>Criptografia de dados sensiveis</li>
              <li>Controles de acesso restritos</li>
              <li>Monitoramento continuo de seguranca</li>
              <li>Backups regulares</li>
              <li>Treinamento de equipe em protecao de dados</li>
            </ul>
            <p>
              Seus dados sao armazenados em servidores seguros localizados no Brasil e mantidos pelo
              tempo necessario para as finalidades descritas ou conforme exigido por lei.
            </p>
          </Section>

          <Section title="5. Seus Direitos (LGPD)">
            <p>Em conformidade com a LGPD, voce tem direito a:</p>
            <ul>
              <li>Confirmar a existencia de tratamento de dados</li>
              <li>Acessar seus dados pessoais</li>
              <li>Corrigir dados incompletos, inexatos ou desatualizados</li>
              <li>Solicitar a anonimizacao, bloqueio ou eliminacao de dados</li>
              <li>Revogar o consentimento</li>
              <li>Solicitar a portabilidade dos dados</li>
              <li>Obter informacoes sobre compartilhamento de dados</li>
            </ul>
            <p>
              Para exercer qualquer um desses direitos, entre em contato atraves do e-mail:{" "}
              <span className="text-primary">privacidade@formilog.com.br</span>
            </p>
          </Section>

          <Section title="6. Cookies">
            <p>
              Utilizamos cookies e tecnologias similares para melhorar sua experiencia de navegacao,
              analisar o uso da plataforma e personalizar conteudo. Voce pode gerenciar suas
              preferencias de cookies atraves das configuracoes do seu navegador.
            </p>
          </Section>

          <Section title="7. Alteracoes na Politica">
            <p>
              Esta Politica de Privacidade pode ser atualizada periodicamente. Notificaremos sobre
              alteracoes significativas atraves do site ou por e-mail. A versao atualizada entrara em
              vigor na data indicada no topo desta pagina.
            </p>
          </Section>

          <Section title="8. Encarregado de Dados (DPO)">
            <p>
              Para questoes relacionadas a protecao de dados e privacidade, entre em contato com nosso
              Encarregado de Protecao de Dados:
            </p>
            <ul>
              <li>E-mail: dpo@formilog.com.br</li>
              <li>Telefone: (11) 9999-9999</li>
            </ul>
          </Section>

          <div className="rounded-xl border border-border bg-card p-6 text-center md:p-8">
            <p className="text-sm text-muted-foreground">
              Duvidas? Entre em contato conosco atraves de{" "}
              <span className="text-primary">contato@formilog.com.br</span>
            </p>
          </div>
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
