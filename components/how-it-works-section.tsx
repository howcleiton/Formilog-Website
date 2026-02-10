"use client"

import { motion } from "framer-motion"
import { Package, Route, Radio, CheckCircle } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const steps = [
  {
    icon: Package,
    title: "Solicitacao de Coleta",
    description:
      "Solicite a coleta diretamente pela plataforma. Simples, rapido e sem burocracia.",
    step: "01",
  },
  {
    icon: Route,
    title: "Roteirizacao Inteligente",
    description:
      "Nossa tecnologia calcula a melhor rota em tempo real, otimizando tempo e custo.",
    step: "02",
  },
  {
    icon: Radio,
    title: "Monitoramento em Tempo Real",
    description:
      "Acompanhe cada etapa da sua entrega com rastreamento ao vivo e notificacoes.",
    step: "03",
  },
  {
    icon: CheckCircle,
    title: "Entrega Eficiente",
    description:
      "Garantimos entregas rapidas e seguras, com comprovacao digital de recebimento.",
    step: "04",
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

export function HowItWorksSection() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="como-funciona" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-primary">
            Processo
          </span>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Como funciona
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Quatro etapas simples para conectar sua logistica urbana com
            eficiencia e tecnologia.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {steps.map((step) => (
            <motion.div
              key={step.step}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
            >
              {/* Step number watermark */}
              <span className="absolute -right-2 -top-4 font-heading text-7xl font-bold text-secondary/50 transition-colors group-hover:text-primary/10">
                {step.step}
              </span>

              <div className="relative z-10">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <step.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-heading text-lg font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
