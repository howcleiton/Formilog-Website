"use client"

import React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MapPin, Search, CheckCircle2, AlertTriangle, Navigation } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface ViaCepData {
  cep: string
  logradouro: string
  complemento: string
  bairro: string
  localidade: string
  uf: string
  erro?: boolean
}

interface CepResult {
  covered: boolean
  logradouro?: string
  bairro?: string
  cidade?: string
  uf?: string
  error?: string
}

const coveredPrefixes = new Set([
  // Zona Sul de Sao Paulo
  "040","041","042","043","044","045","046","047","048","049",
  "056","057","058",
  // Grande ABC
  "090","091","092","093","094","095","096","097","098","099",
])

async function checkCep(cep: string): Promise<CepResult> {
  const cleaned = cep.replace(/\D/g, "")
  if (cleaned.length < 8) {
    return { covered: false, error: "CEP invalido" }
  }

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cleaned}/json/`)
    const data: ViaCepData = await response.json()

    if (data.erro) {
      return { covered: false, error: "CEP nao encontrado" }
    }

    const prefix = cleaned.substring(0, 3)
    const isCovered = coveredPrefixes.has(prefix)

    return {
      covered: isCovered,
      logradouro: data.logradouro || undefined,
      bairro: data.bairro || undefined,
      cidade: data.localidade || undefined,
      uf: data.uf || undefined,
    }
  } catch {
    return { covered: false, error: "Erro ao consultar CEP. Tente novamente." }
  }
}

export function CepLookupSection() {
  const [cep, setCep] = useState("")
  const [result, setResult] = useState<CepResult | null>(null)
  const [hasSearched, setHasSearched] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const { ref, isVisible } = useScrollAnimation(0.1)

  function formatCep(value: string) {
    const cleaned = value.replace(/\D/g, "")
    if (cleaned.length > 5) {
      return `${cleaned.slice(0, 5)}-${cleaned.slice(5, 8)}`
    }
    return cleaned
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const formatted = formatCep(e.target.value)
    setCep(formatted)
    setHasSearched(false)
    setResult(null)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const cleaned = cep.replace(/\D/g, "")
    if (cleaned.length < 8) return

    setIsSearching(true)
    setHasSearched(false)
    setResult(null)

    const res = await checkCep(cleaned)
    setResult(res)
    setHasSearched(true)
    setIsSearching(false)
  }

  const cleaned = cep.replace(/\D/g, "")
  const isValid = cleaned.length === 8

  return (
    <section id="consulta-cep" className="relative py-24 md:py-32">
      {/* Background accent */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.03] to-transparent" aria-hidden="true" />

      <div className="mx-auto max-w-3xl px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-primary">
            Cobertura
          </span>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Consulte sua area de atendimento
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Digite seu CEP e verifique se a Formilog atende a sua regiao.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <form
            onSubmit={handleSubmit}
            className="relative mx-auto overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-xl shadow-background/50"
          >
            {/* Decorative glow */}
            <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-foreground">Verificar CEP</h3>
                  <p className="text-sm text-muted-foreground">Zona Sul de SP e Grande ABC Paulista</p>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={cep}
                    onChange={handleChange}
                    placeholder="00000-000"
                    maxLength={9}
                    className="h-12 w-full rounded-lg border border-border bg-secondary px-4 text-lg font-medium text-foreground placeholder:text-muted-foreground/50 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                    aria-label="Digite seu CEP"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!isValid || isSearching}
                  className="flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 font-semibold text-primary-foreground transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/25 disabled:opacity-40 disabled:hover:scale-100 disabled:hover:shadow-none"
                >
                  {isSearching ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Search className="h-5 w-5" />
                    </motion.div>
                  ) : (
                    <>
                      <Search className="h-5 w-5" />
                      <span className="hidden sm:inline">Verificar</span>
                    </>
                  )}
                </button>
              </div>

              {/* Result */}
              <AnimatePresence mode="wait">
                {hasSearched && result && (
                  <motion.div
                    key={result.covered ? "covered" : "not-covered"}
                    initial={{ opacity: 0, y: 15, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -10, height: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-6"
                  >
                    {result.error ? (
                      <div className="flex items-start gap-3 rounded-xl border border-[hsl(0,60%,30%)] bg-[hsl(0,60%,10%)] p-4">
                        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[hsl(0,80%,55%)]" />
                        <div>
                          <p className="font-semibold text-[hsl(0,60%,70%)]">{result.error}</p>
                          <p className="mt-1 text-sm text-[hsl(0,40%,55%)]">
                            Verifique o CEP digitado e tente novamente.
                          </p>
                        </div>
                      </div>
                    ) : result.covered ? (
                      <div className="rounded-xl border border-[hsl(150,60%,30%)] bg-[hsl(150,60%,10%)] p-4">
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[hsl(150,60%,50%)]" />
                          <div className="flex-1">
                            <p className="font-semibold text-[hsl(150,60%,70%)]">
                              Atendemos sua regiao!
                            </p>
                          </div>
                        </div>
                        <div className="mt-3 flex flex-col gap-2 border-t border-[hsl(150,60%,20%)] pt-3">
                          {result.logradouro && (
                            <div className="flex items-start gap-2">
                              <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(150,50%,45%)]" />
                              <p className="text-sm text-[hsl(150,40%,65%)]">
                                <span className="font-medium text-[hsl(150,50%,75%)]">Rua:</span>{" "}
                                {result.logradouro}
                              </p>
                            </div>
                          )}
                          {result.bairro && (
                            <div className="flex items-start gap-2">
                              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(150,50%,45%)]" />
                              <p className="text-sm text-[hsl(150,40%,65%)]">
                                <span className="font-medium text-[hsl(150,50%,75%)]">Bairro:</span>{" "}
                                {result.bairro}
                              </p>
                            </div>
                          )}
                          {result.cidade && (
                            <div className="flex items-start gap-2">
                              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(150,50%,45%)]" />
                              <p className="text-sm text-[hsl(150,40%,65%)]">
                                <span className="font-medium text-[hsl(150,50%,75%)]">Cidade:</span>{" "}
                                {result.cidade}{result.uf ? ` - ${result.uf}` : ""}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-xl border border-[hsl(40,60%,30%)] bg-[hsl(40,60%,10%)] p-4">
                        <div className="flex items-start gap-3">
                          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[hsl(40,80%,55%)]" />
                          <div className="flex-1">
                            <p className="font-semibold text-[hsl(40,60%,70%)]">
                              Ainda nao atendemos essa regiao
                            </p>
                          </div>
                        </div>
                        {(result.logradouro || result.bairro || result.cidade) && (
                          <div className="mt-3 flex flex-col gap-2 border-t border-[hsl(40,60%,20%)] pt-3">
                            {result.logradouro && (
                              <div className="flex items-start gap-2">
                                <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(40,50%,45%)]" />
                                <p className="text-sm text-[hsl(40,40%,65%)]">
                                  <span className="font-medium text-[hsl(40,50%,75%)]">Rua:</span>{" "}
                                  {result.logradouro}
                                </p>
                              </div>
                            )}
                            {result.bairro && (
                              <div className="flex items-start gap-2">
                                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(40,50%,45%)]" />
                                <p className="text-sm text-[hsl(40,40%,65%)]">
                                  <span className="font-medium text-[hsl(40,50%,75%)]">Bairro:</span>{" "}
                                  {result.bairro}
                                </p>
                              </div>
                            )}
                            {result.cidade && (
                              <div className="flex items-start gap-2">
                                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(40,50%,45%)]" />
                                <p className="text-sm text-[hsl(40,40%,65%)]">
                                  <span className="font-medium text-[hsl(40,50%,75%)]">Cidade:</span>{" "}
                                  {result.cidade}{result.uf ? ` - ${result.uf}` : ""}
                                </p>
                              </div>
                            )}
                          </div>
                        )}
                        <p className="mt-3 text-sm text-[hsl(40,40%,55%)]">
                          Estamos em expansao continua. Em breve poderemos atender sua area!
                        </p>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>

          {/* Coverage areas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 grid gap-4 sm:grid-cols-2"
          >
            <div className="rounded-xl border border-border bg-card p-5">
              <h4 className="mb-3 flex items-center gap-2 font-heading text-sm font-bold text-foreground">
                <span className="h-2 w-2 rounded-full bg-primary" />
                Zona Sul de Sao Paulo
              </h4>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Vila Mariana, Santo Amaro, Morumbi, Brooklin, Campo Belo, Ipiranga, Jabaquara, Interlagos e regiao.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <h4 className="mb-3 flex items-center gap-2 font-heading text-sm font-bold text-foreground">
                <span className="h-2 w-2 rounded-full bg-primary" />
                Grande ABC Paulista
              </h4>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Santo Andre, Sao Bernardo do Campo, Sao Caetano do Sul, Diadema, Maua, Ribeirao Pires e Rio Grande da Serra.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
