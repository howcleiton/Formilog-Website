"use client"

import { motion } from "framer-motion"
import { Truck, Cpu, Radar, TrendingUp } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const advantages = [
  {
    icon: Truck,
    title: "Logistica Urbana Especializada",
    description:
      "Focamos exclusivamente na ultima milha urbana, com processos otimizados para entregas rapidas em areas metropolitanas.",
  },
  {
    icon: Cpu,
    title: "Tecnologia Propria",
    description:
      "Plataforma desenvolvida internamente com inteligencia artificial para roteirizacao e gestao de frotas em tempo real.",
  },
  {
    icon: Radar,
    title: "Monitoramento em Tempo Real",
    description:
      "Rastreamento completo de cada encomenda, com atualizacoes ao vivo e notificacoes automaticas a cada etapa.",
  },
  {
    icon: TrendingUp,
    title: "Expansao Continua",
    description:
      "Estamos constantemente ampliando nossas areas de cobertura, levando logistica de qualidade a mais regioes.",
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

export function WhyChooseSection() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="vantagens" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6" ref={ref}>
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-primary">
              Diferenciais
            </span>
            <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
              Por que escolher a{" "}
              <span className="text-primary">Formilog</span>
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground leading-relaxed">
              Combinamos expertise em logistica urbana com tecnologia de ponta
              para entregar resultados excepcionais ao seu negocio.
            </p>

            {/* Decorative element */}
            <div className="mt-8 flex items-center gap-3">
              <div className="h-px flex-1 bg-gradient-to-r from-primary/50 to-transparent" />
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse-glow" />
            </div>
          </motion.div>

          {/* Right column - cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            className="grid gap-4 sm:grid-cols-2"
          >
            {advantages.map((adv) => (
              <motion.div
                key={adv.title}
                variants={itemVariants}
                className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <adv.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 font-heading text-base font-bold text-foreground">
                  {adv.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {adv.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
