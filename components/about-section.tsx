"use client"

import { motion } from "framer-motion"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function AboutSection() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="sobre" className="relative py-24 md:py-32">
      {/* Background accent */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" aria-hidden="true" />

      <div className="mx-auto max-w-4xl px-6 text-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-primary">
            Sobre nos
          </span>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Nossa missao
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8"
        >
          <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
            A Formilog nasceu com o proposito de transformar a logistica urbana
            por meio de tecnologia e inovacao. Acreditamos que coletas e entregas
            podem ser mais rapidas, transparentes e inteligentes.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground md:text-xl">
            Nossa plataforma conecta empresas e consumidores com uma rede
            logistica eficiente, oferecendo roteirizacao inteligente,
            monitoramento em tempo real e expansao continua de areas atendidas.
            Estamos construindo o futuro da logistica de ultima milha no Brasil.
          </p>
        </motion.div>

        {/* Decorative divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={isVisible ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto mt-12 flex items-center justify-center gap-3"
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/50" />
          <div className="h-2 w-2 rounded-full bg-primary" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/50" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4"
        >
          {[
            { value: "2024", label: "Fundacao" },
            { value: "SP", label: "Sede" },
            { value: "8+", label: "Cidades" },
            { value: "24/7", label: "Monitoramento" },
          ].map((item) => (
            <div key={item.label}>
              <div className="font-heading text-2xl font-bold text-primary">
                {item.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
