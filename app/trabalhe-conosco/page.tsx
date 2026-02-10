"use client"

import React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowLeft,
  Users,
  Send,
  TrendingUp,
  Clock,
  MapPin,
  CheckCircle2,
  ChevronDown,
  FileText,
  Shield,
  Zap,
} from "lucide-react"
import Link from "next/link"

const reasons = [
  {
    icon: TrendingUp,
    title: "Autonomia total",
    description:
      "Voce define seus horarios, rotas e frequencia de trabalho. Sem subordinacao hierarquica, sem escalas obrigatorias.",
  },
  {
    icon: Clock,
    title: "Flexibilidade de agenda",
    description:
      "Conecte-se quando quiser. Aceite ou recuse chamados livremente. Concilie com outras atividades ou plataformas.",
  },
  {
    icon: MapPin,
    title: "Impacto real na cidade",
    description:
      "Seu trabalho impacta diretamente a logistica urbana de Sao Paulo e Grande ABC. Voce ajuda a conectar pessoas e negocios todos os dias.",
  },
  {
    icon: Zap,
    title: "Pagamento por producao",
    description:
      "Receba por cada servico concluido conforme os valores vigentes na plataforma. Quanto mais entregas, maior sua receita.",
  },
  {
    icon: Users,
    title: "Diversidade e inclusao",
    description:
      "Acreditamos que a diversidade fortalece nosso ecossistema. Todas as vagas sao abertas a pessoas de diferentes origens, generos e experiencias.",
  },
]

function CollapsibleSection({
  icon: Icon,
  title,
  children,
  defaultOpen = false,
}: {
  icon: React.ElementType
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden transition-colors hover:border-primary/20">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center gap-3 p-5 text-left"
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="h-4 w-4" />
        </div>
        <span className="flex-1 font-heading text-sm font-bold text-foreground">{title}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="border-t border-border px-5 py-4">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function TrabalheConoscoPage() {
  const [formData, setFormData] = useState({
    nome: "",
    whatsapp: "",
    email: "",
  })
  const [accepted, setAccepted] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  function formatWhatsApp(value: string) {
    const cleaned = value.replace(/\D/g, "")
    if (cleaned.length > 10) {
      return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7, 11)}`
    }
    if (cleaned.length > 6) {
      return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 6)}-${cleaned.slice(6, 10)}`
    }
    if (cleaned.length > 2) {
      return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2)}`
    }
    return cleaned
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    if (name === "whatsapp") {
      setFormData((prev) => ({ ...prev, [name]: formatWhatsApp(value) }))
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!accepted) return
    setSending(true)
    setTimeout(() => {
      setSending(false)
      setSubmitted(true)
    }, 1200)
  }

  const isValid =
    formData.nome.trim().length > 2 &&
    formData.whatsapp.replace(/\D/g, "").length >= 10 &&
    formData.email.includes("@") &&
    accepted

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-5xl items-center gap-4 px-6 py-6">
          <Link
            href="/"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:text-primary"
            aria-label="Voltar ao inicio"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="font-heading text-xl font-bold text-foreground">Trabalhe Conosco</h1>
              <p className="text-sm text-muted-foreground">Seja um parceiro Formilog</p>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-12">
        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
            Seja um parceiro Formilog
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Estamos sempre em busca de parceiros comprometidos para fazer parte do nosso ecossistema
            de entregas. Atuamos com prestacao de servicos (CNPJ/CPF) sem vinculo empregaticio.
            Leia os termos abaixo e envie seus dados para iniciar o processo.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Form column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="sticky top-24 rounded-2xl border border-border bg-card p-6 shadow-xl shadow-background/50 md:p-8">
              <h3 className="mb-2 font-heading text-lg font-bold text-foreground">
                Envie seus dados
              </h3>
              <p className="mb-6 text-sm text-muted-foreground">
                Preencha o formulario e entraremos em contato.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-4 py-8 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[hsl(150,60%,15%)]">
                    <CheckCircle2 className="h-8 w-8 text-[hsl(150,60%,50%)]" />
                  </div>
                  <h4 className="font-heading text-lg font-bold text-foreground">
                    Dados enviados com sucesso!
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Obrigado pelo seu interesse. Nossa equipe analisara seu perfil e entrara em contato
                    em breve.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false)
                      setAccepted(false)
                      setFormData({ nome: "", whatsapp: "", email: "" })
                    }}
                    className="mt-2 text-sm text-primary transition-colors hover:underline"
                  >
                    Enviar outro formulario
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label htmlFor="nome" className="mb-1.5 block text-sm font-medium text-foreground">
                      Nome completo
                    </label>
                    <input
                      id="nome"
                      name="nome"
                      type="text"
                      value={formData.nome}
                      onChange={handleChange}
                      placeholder="Seu nome completo"
                      className="h-12 w-full rounded-lg border border-border bg-secondary px-4 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="whatsapp" className="mb-1.5 block text-sm font-medium text-foreground">
                      Numero de WhatsApp
                    </label>
                    <input
                      id="whatsapp"
                      name="whatsapp"
                      type="tel"
                      value={formData.whatsapp}
                      onChange={handleChange}
                      placeholder="(11) 99999-9999"
                      maxLength={15}
                      className="h-12 w-full rounded-lg border border-border bg-secondary px-4 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
                      E-mail
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="seu@email.com"
                      className="h-12 w-full rounded-lg border border-border bg-secondary px-4 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  {/* Checkbox de aceite */}
                  <div className="mt-2 flex items-start gap-3 rounded-lg border border-border bg-secondary/50 p-4">
                    <input
                      type="checkbox"
                      id="aceite"
                      checked={accepted}
                      onChange={(e) => setAccepted(e.target.checked)}
                      className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-border accent-[hsl(var(--primary))]"
                    />
                    <label htmlFor="aceite" className="cursor-pointer text-sm leading-relaxed text-muted-foreground">
                      Li e aceito os{" "}
                      <span className="font-medium text-primary">
                        Termos de Uso e Prestacao de Servicos
                      </span>{" "}
                      e as{" "}
                      <span className="font-medium text-primary">
                        Diretrizes de Experiencia e Seguranca (Manual do Parceiro)
                      </span>{" "}
                      descritos nesta pagina.
                    </label>
                  </div>

                  {!accepted && (
                    <p className="text-xs text-muted-foreground">
                      Voce precisa ler e aceitar os termos e diretrizes ao lado para enviar sua candidatura.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={!isValid || sending}
                    className="mt-2 flex h-12 items-center justify-center gap-2 rounded-lg bg-primary font-semibold text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/25 disabled:opacity-40 disabled:hover:scale-100 disabled:hover:shadow-none"
                  >
                    {sending ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Send className="h-5 w-5" />
                      </motion.div>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        Enviar candidatura
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Right column: reasons + terms */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col gap-10 lg:col-span-3"
          >
            {/* Por que ser parceiro */}
            <div>
              <h3 className="mb-2 font-heading text-2xl font-bold text-foreground">
                Por que ser parceiro Formilog?
              </h3>
              <p className="mb-6 text-muted-foreground">
                Mais do que uma plataforma de logistica, somos um ecossistema que valoriza a autonomia
                e a liberdade dos nossos parceiros.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                {reasons.map((reason, i) => (
                  <motion.div
                    key={reason.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                    className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <reason.icon className="h-5 w-5" />
                    </div>
                    <h4 className="mb-1.5 font-heading text-sm font-bold text-foreground">
                      {reason.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {reason.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Termos e Diretrizes */}
            <div>
              <h3 className="mb-2 font-heading text-2xl font-bold text-foreground">
                Termos e Diretrizes
              </h3>
              <p className="mb-6 text-muted-foreground">
                Leia atentamente os documentos abaixo antes de enviar sua candidatura. O aceite e obrigatorio.
              </p>

              <div className="flex flex-col gap-3">
                {/* Termo CPF */}
                <CollapsibleSection icon={FileText} title="Termo de Uso e Prestacao de Servicos (Pessoa Fisica - CPF)">
                  <div className="flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground">
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">1. Identificacao do Entregador</h5>
                      <p>Nome completo, CPF, E-mail, Veiculo e Placa (Campos preenchidos via cadastro).</p>
                    </div>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">2. Das Partes</h5>
                      <p>De um lado, FORMILOG, plataforma de gestao logistica, doravante denominada PLATAFORMA. De outro lado, o ENTREGADOR, identificado acima. O aceite eletronico implica na adesao irrestrita a este termo.</p>
                    </div>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">3. Do Objeto</h5>
                      <p>Intermediacao, por meio da PLATAFORMA, de servicos autonomos de coleta e entrega de mercadorias, sem qualquer garantia de exclusividade ou volume minimo.</p>
                    </div>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">4. Da Natureza da Relacao e Autonomia</h5>
                      <p><strong className="text-foreground/80">4.1. Inexistencia de Vinculo:</strong> A relacao e estritamente civil e comercial. Inexiste qualquer vinculo empregaticio, subordinacao hierarquica, habitualidade obrigatoria ou dependencia economica.</p>
                      <p className="mt-1"><strong className="text-foreground/80">4.2. Autonomia Operacional:</strong> O ENTREGADOR e o unico responsavel pela gestao de seu tempo, escolha de rotas e frequencia de uso. A PLATAFORMA nao exerce poder diretivo ou disciplinar.</p>
                      <p className="mt-1"><strong className="text-foreground/80">4.3. Liberdade de Agenda:</strong> O ENTREGADOR tem plena liberdade para aceitar ou recusar chamados, bem como para prestar servicos a terceiros ou outras plataformas concorrentes simultaneamente.</p>
                      <p className="mt-1"><strong className="text-foreground/80">4.4. Meios de Trabalho:</strong> O ENTREGADOR providenciara, as suas expensas, as ferramentas necessarias (veiculo, smartphone, plano de dados, combustivel e EPIs), responsabilizando-se pela manutencao e custos operacionais.</p>
                    </div>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">5. Das Obrigacoes e Responsabilidades</h5>
                      <p><strong className="text-foreground/80">5.1.</strong> O ENTREGADOR responde civil e criminalmente pela integridade das mercadorias desde a coleta ate o registro da entrega.</p>
                      <p className="mt-1"><strong className="text-foreground/80">5.2. Seguros:</strong> A PLATAFORMA nao fornece cobertura de seguro de vida, saude ou contra danos ao veiculo. Sinistros e acidentes sao de inteira responsabilidade do ENTREGADOR.</p>
                      <p className="mt-1"><strong className="text-foreground/80">5.3. Conduta:</strong> E obrigatorio o cumprimento das leis de transito e o tratamento etico com os clientes finais.</p>
                    </div>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">6. Da Remuneracao</h5>
                      <p><strong className="text-foreground/80">6.1.</strong> O pagamento sera efetuado por servico concluido, conforme os valores e prazos vigentes na PLATAFORMA no momento do aceite da rota.</p>
                      <p className="mt-1"><strong className="text-foreground/80">6.2.</strong> O ENTREGADOR e responsavel pelos seus proprios encargos previdenciarios e tributarios decorrentes da atividade autonoma.</p>
                    </div>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">7. Privacidade e LGPD (Lei 13.709/2018)</h5>
                      <p><strong className="text-foreground/80">7.1.</strong> O ENTREGADOR autoriza o tratamento de seus dados para fins operacionais.</p>
                      <p className="mt-1"><strong className="text-foreground/80">7.2. Confidencialidade:</strong> O ENTREGADOR obriga-se a utilizar os dados dos clientes finais (nome/endereco) estritamente para a execucao da entrega, sendo vedado o armazenamento ou contato posterior para fins pessoais.</p>
                    </div>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">8. Do Distrato e Bloqueio</h5>
                      <p>Qualquer das partes podera rescindir este termo a qualquer momento atraves do descredenciamento na plataforma. A PLATAFORMA reserva-se o direito de bloquear o acesso em caso de fraude, violacao etica ou descumprimento legal.</p>
                    </div>
                  </div>
                </CollapsibleSection>

                {/* Contrato PJ */}
                <CollapsibleSection icon={FileText} title="Contrato de Prestacao de Servicos (Pessoa Juridica - CNPJ)">
                  <div className="flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground">
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">1. Identificacao da Contratada</h5>
                      <p>Razao Social, CNPJ, Representante Legal (Campos preenchidos via cadastro).</p>
                    </div>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">2. Do Objeto</h5>
                      <p>Prestacao de servicos logisticos de coleta e entrega por meio de estrutura empresarial propria, intermediados pela plataforma FORMILOG.</p>
                    </div>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">3. Da Natureza Juridica e Responsabilidade Trabalhista</h5>
                      <p><strong className="text-foreground/80">3.1. Relacao B2B:</strong> Este contrato e de natureza empresarial (Business-to-Business).</p>
                      <p className="mt-1"><strong className="text-foreground/80">3.2. Independencia de Mao de Obra:</strong> Caso a CONTRATADA utilize prepostos ou empregados, esta assume integral e exclusiva responsabilidade por todas as obrigacoes trabalhistas, previdenciarias e acidentarias, devendo manter a FORMILOG indene de qualquer reclamacao judicial.</p>
                      <p className="mt-1"><strong className="text-foreground/80">3.3. Autonomia Tecnica:</strong> A CONTRATADA possui total autonomia na execucao das atividades e na gestao de sua equipe.</p>
                    </div>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">4. Das Obrigacoes da Contratada</h5>
                      <p><strong className="text-foreground/80">4.1.</strong> Executar os servicos com diligencia, utilizando veiculos e motoristas devidamente regularizados perante os orgaos competentes.</p>
                      <p className="mt-1"><strong className="text-foreground/80">4.2. Encargos:</strong> Responsabilizar-se pelo pagamento de todos os tributos (ISS, IRPJ, CSLL, PIS/COFINS) e contribuicoes incidentes sobre sua atividade.</p>
                      <p className="mt-1"><strong className="text-foreground/80">4.3. Subcontratacao:</strong> A CONTRATADA podera subcontratar pessoal, permanecendo responsavel solidaria pela qualidade e seguranca do servico prestado.</p>
                    </div>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">5. Da Responsabilidade Civil</h5>
                      <p><strong className="text-foreground/80">5.1.</strong> A CONTRATADA responde por danos, extravios ou avarias nas mercadorias transportadas.</p>
                      <p className="mt-1"><strong className="text-foreground/80">5.2.</strong> A CONTRATADA obriga-se a ressarcir a FORMILOG ou terceiros por eventuais prejuizos decorrentes de atos ilicitos ou negligencia de seus prepostos.</p>
                    </div>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">6. Da Remuneracao e Faturamento</h5>
                      <p><strong className="text-foreground/80">6.1.</strong> Os valores serao repassados conforme a producao/rotas executadas, seguindo a tabela vigente na PLATAFORMA.</p>
                      <p className="mt-1"><strong className="text-foreground/80">6.2.</strong> A CONTRATADA devera emitir nota fiscal de servicos sempre que solicitado ou conforme a legislacao municipal vigente.</p>
                    </div>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">7. Protecao de Dados (LGPD)</h5>
                      <p>As partes declaram-se cientes das obrigacoes da Lei 13.709/2018. A CONTRATADA atua como Operadora de Dados, devendo zelar pelo sigilo das informacoes dos clientes finais as quais tiver acesso.</p>
                    </div>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">8. Da Rescisao e Foro</h5>
                      <p><strong className="text-foreground/80">8.1.</strong> O contrato pode ser rescindido por qualquer das partes, a qualquer tempo, sem onus ou multas, mediante encerramento da conta na plataforma.</p>
                      <p className="mt-1"><strong className="text-foreground/80">8.2.</strong> Fica eleito o foro da Comarca de domicilio da sede da FORMILOG para dirimir quaisquer controversias.</p>
                    </div>
                  </div>
                </CollapsibleSection>

                {/* Manual do Parceiro */}
                <CollapsibleSection icon={Shield} title="Diretrizes de Experiencia e Seguranca (Manual do Parceiro)">
                  <div className="flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground">
                    <p className="italic text-foreground/70">Este documento estabelece os padroes de qualidade esperados para a manutencao da parceria com a plataforma FORMILOG.</p>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">1. Da Qualidade no Atendimento</h5>
                      <p>Para que o PARCEIRO mantenha uma boa avaliacao na plataforma e continue recebendo ofertas de rotas, recomenda-se:</p>
                      <ul className="mt-1 list-inside list-disc space-y-1">
                        <li><strong className="text-foreground/80">Cordialidade:</strong> O tratamento respeitoso com lojistas e clientes finais e fundamental para a harmonia do ecossistema Formilog.</li>
                        <li><strong className="text-foreground/80">Comunicacao:</strong> Em caso de imprevistos na rota, utilize os canais de suporte da plataforma para informar a situacao e buscar orientacoes.</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">2. Do Manuseio e Seguranca das Cargas</h5>
                      <p>O zelo pela mercadoria e um pilar da parceria:</p>
                      <ul className="mt-1 list-inside list-disc space-y-1">
                        <li><strong className="text-foreground/80">Acomodacao:</strong> Recomenda-se que as mercadorias sejam alocadas de forma a evitar quedas ou pressoes que possam danificar a embalagem original.</li>
                        <li><strong className="text-foreground/80">Conferencia:</strong> Sugerimos que o PARCEIRO verifique o estado externo do pacote no ato da coleta. Caso note avarias, informe ao lojista imediatamente antes de iniciar o trajeto.</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">3. Da Seguranca Operacional e EPIs</h5>
                      <p>A seguranca do PARCEIRO e prioritaria:</p>
                      <ul className="mt-1 list-inside list-disc space-y-1">
                        <li><strong className="text-foreground/80">Equipamentos:</strong> Para sua protecao, recomendamos fortemente o uso de calcados fechados, capacetes (para motos) e demais equipamentos de protecao individual compativeis com a legislacao de transito vigente.</li>
                        <li><strong className="text-foreground/80">Leis de Transito:</strong> O cumprimento das normas de transito e obrigatorio e de responsabilidade exclusiva do condutor do veiculo.</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">4. Do Uso Etico dos Dados (LGPD)</h5>
                      <p>Em conformidade com a Lei Geral de Protecao de Dados:</p>
                      <ul className="mt-1 list-inside list-disc space-y-1">
                        <li><strong className="text-foreground/80">Sigilo:</strong> Os dados de clientes (nome, endereco, telefone) sao fornecidos exclusivamente para a finalidade da entrega. E terminantemente proibido o armazenamento ou uso desses dados para contatos pessoais ou fora do escopo do servico.</li>
                        <li><strong className="text-foreground/80">Privacidade:</strong> Nao tire fotos de clientes ou de documentos sem que haja a funcionalidade especifica para isso dentro do aplicativo.</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">5. Padroes de Uso da Plataforma</h5>
                      <p>Para garantir a integridade do sistema, o PARCEIRO declara ciencia de que:</p>
                      <ul className="mt-1 list-inside list-disc space-y-1">
                        <li><strong className="text-foreground/80">Uso de Conta:</strong> O acesso e pessoal e intransferivel. O compartilhamento de credenciais pode gerar o descredenciamento imediato por questoes de seguranca.</li>
                        <li><strong className="text-foreground/80">Finalizacao de Rotas:</strong> O status de {'"Entregue"'} deve ser acionado apenas no momento exato em que a posse do objeto for transferida ao destinatario.</li>
                        <li><strong className="text-foreground/80">Autonomia:</strong> O PARCEIRO tem total liberdade para decidir seus horarios de conexao, podendo inclusive recusar qualquer oferta de rota sem que isso configure penalidade disciplinar, respeitando-se apenas as regras de score da plataforma.</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="mb-1 font-semibold text-foreground">6. Manutencao da Parceria</h5>
                      <p>A FORMILOG reserva-se o direito de descredenciar usuarios que:</p>
                      <ol className="mt-1 list-inside list-decimal space-y-1">
                        <li>Pratiquem atos de violencia ou desrespeito comprovado.</li>
                        <li>Cometam fraudes no sistema de localizacao (GPS falso).</li>
                        <li>Possuam recorrencia de avarias e extravios de mercadorias por negligencia.</li>
                        <li>Violem qualquer clausula do Termo de Uso aceito no cadastro.</li>
                      </ol>
                    </div>
                  </div>
                </CollapsibleSection>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
