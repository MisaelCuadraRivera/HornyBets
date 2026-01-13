import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Flame,
  Zap,
  TrendingUp,
  Users,
  Trophy,
  Sparkles,
  Target,
  Layers,
  Swords,
  Star,
  ChevronRight,
} from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main>
        {/* Hero Section - Super llamativo */}
        <section className="relative overflow-hidden border-b border-border">
          {/* Animated background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-fire-orange/10" />
          <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-primary/30 blur-[100px] animate-pulse" />
          <div className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-fire-orange/20 blur-[120px] animate-pulse" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-neon-green/5 blur-[150px]" />

          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <div className="mx-auto max-w-4xl text-center">
              {/* Live indicator */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neon-green/50 bg-neon-green/10 px-4 py-2 text-sm font-medium text-neon-green">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-green opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-green"></span>
                </span>
                247 mercados activos ahora mismo
              </div>

              <h1 className="text-balance text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
                <span className="text-foreground">Apuesta.</span>
                <br />
                <span className="text-gradient">Compite.</span>
                <br />
                <span className="text-foreground">Gana.</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-pretty text-xl leading-8 text-muted-foreground">
                La plataforma de predicciones más salvaje de Web3.
                <span className="text-primary font-semibold"> Ligas, batallas, cartas coleccionables</span> y una
                comunidad que no para.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href="/mercados">
                  <Button
                    size="lg"
                    className="group bg-gradient-to-r from-primary to-fire-orange hover:opacity-90 text-lg px-8 py-6 animate-pulse-glow"
                  >
                    Empezar a Apostar
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link href="/social">
                  <Button variant="outline" size="lg" className="neon-border text-lg px-8 py-6 bg-transparent">
                    <Users className="mr-2 h-5 w-5" />
                    Ver Comunidad
                  </Button>
                </Link>
              </div>

              {/* Stats animadas */}
              <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="glass-card rounded-2xl p-4 text-center">
                  <p className="text-2xl font-bold text-gradient sm:text-3xl">$4.2M</p>
                  <p className="text-xs text-muted-foreground sm:text-sm">Volumen 24h</p>
                </div>
                <div className="glass-card rounded-2xl p-4 text-center">
                  <p className="text-2xl font-bold text-gradient sm:text-3xl">28K</p>
                  <p className="text-xs text-muted-foreground sm:text-sm">Apostadores</p>
                </div>
                <div className="glass-card rounded-2xl p-4 text-center">
                  <p className="text-2xl font-bold text-gradient sm:text-3xl">892</p>
                  <p className="text-xs text-muted-foreground sm:text-sm">Mercados</p>
                </div>
                <div className="glass-card rounded-2xl p-4 text-center">
                  <p className="text-2xl font-bold text-gradient sm:text-3xl">12</p>
                  <p className="text-xs text-muted-foreground sm:text-sm">Ligas Activas</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tipos de Mercados */}
        <section className="border-b border-border py-20 bg-gradient-to-b from-background to-card/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Modos de Juego</Badge>
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl">No es solo SÍ o NO</h2>
              <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
                Múltiples formas de apostar. Elige tu estilo.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {/* Binary Markets */}
              <Link href="/mercados?type=binary">
                <Card className="glass-card group hover:scale-[1.02] transition-all duration-300 cursor-pointer h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-neon-green to-neon-green/50">
                        <Target className="h-6 w-6 text-foreground" />
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground">Clásico</h3>
                        <p className="text-xs text-muted-foreground">SÍ o NO</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      El formato tradicional. ¿Pasará o no pasará? Simple y directo.
                    </p>
                    <div className="flex items-center text-primary text-sm font-medium">
                      Ver mercados <ChevronRight className="h-4 w-4 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>

              {/* Ladder Markets */}
              <Link href="/mercados?type=ladder">
                <Card className="glass-card group hover:scale-[1.02] transition-all duration-300 cursor-pointer h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-electric-blue to-electric-blue/50">
                        <Layers className="h-6 w-6 text-foreground" />
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground">Escalera</h3>
                        <p className="text-xs text-muted-foreground">Múltiples rangos</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      ¿A qué precio cerrará BTC? Elige entre múltiples rangos de precio.
                    </p>
                    <div className="flex items-center text-primary text-sm font-medium">
                      Ver mercados <ChevronRight className="h-4 w-4 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>

              {/* Closest Wins */}
              <Link href="/mercados?type=closest">
                <Card className="glass-card group hover:scale-[1.02] transition-all duration-300 cursor-pointer h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-fire-orange to-fire-orange/50">
                        <Star className="h-6 w-6 text-foreground" />
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground">El Más Cercano</h3>
                        <p className="text-xs text-muted-foreground">Adivina el número</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      ¿Cuántos likes tendrá este tweet? El más cercano gana todo el pozo.
                    </p>
                    <div className="flex items-center text-primary text-sm font-medium">
                      Ver mercados <ChevronRight className="h-4 w-4 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>

              {/* Flash Markets */}
              <Link href="/flash">
                <Card className="glass-card group hover:scale-[1.02] transition-all duration-300 cursor-pointer h-full border-fire-orange/30">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-fire-orange to-primary animate-pulse">
                        <Zap className="h-6 w-6 text-foreground" />
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground">Flash</h3>
                        <Badge variant="outline" className="text-[10px] border-fire-orange text-fire-orange">
                          HOT
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Mercados de 5 a 60 minutos. Adrenalina pura. Resultados rápidos.
                    </p>
                    <div className="flex items-center text-primary text-sm font-medium">
                      Ver mercados <ChevronRight className="h-4 w-4 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>

              {/* Leagues */}
              <Link href="/ligas">
                <Card className="glass-card group hover:scale-[1.02] transition-all duration-300 cursor-pointer h-full border-neon-green/30">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-neon-green to-electric-blue">
                        <Trophy className="h-6 w-6 text-foreground" />
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground">Ligas</h3>
                        <Badge variant="outline" className="text-[10px] border-neon-green text-neon-green">
                          NUEVO
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Temporadas de 7-30 días. Compite contra otros. Sube en el ranking.
                    </p>
                    <div className="flex items-center text-primary text-sm font-medium">
                      Ver ligas <ChevronRight className="h-4 w-4 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>

              {/* Deck Cards */}
              <Link href="/cartas">
                <Card className="glass-card group hover:scale-[1.02] transition-all duration-300 cursor-pointer h-full border-primary/30">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-fire-orange">
                        <Flame className="h-6 w-6 text-foreground" />
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground">Cartas</h3>
                        <Badge variant="outline" className="text-[10px] border-primary text-primary">
                          COLECCIONABLE
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Cartas comunes, raras, épicas y legendarias. Colecciona y tradea.
                    </p>
                    <div className="flex items-center text-primary text-sm font-medium">
                      Ver cartas <ChevronRight className="h-4 w-4 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>
        </section>

        {/* Sección Social */}
        <section className="border-b border-border py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <Badge className="mb-4 bg-electric-blue/10 text-electric-blue border-electric-blue/20">
                  Red Social
                </Badge>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-6">El Twitter de los Apostadores</h2>
                <p className="text-muted-foreground mb-8">
                  Sigue a los mejores traders. Comparte tus predicciones. Crea tu reputación. No es solo apostar, es
                  demostrar que tienes razón.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Sigue a los Mejores</h4>
                      <p className="text-sm text-muted-foreground">
                        Encuentra traders con historial probado y copia sus estrategias.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-fire-orange/10">
                      <Swords className="h-5 w-5 text-fire-orange" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Trader vs Crowd</h4>
                      <p className="text-sm text-muted-foreground">
                        Desafía al mercado. Si tu predicción es mejor, ganas más.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neon-green/10">
                      <Trophy className="h-5 w-5 text-neon-green" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Construye tu Reputación</h4>
                      <p className="text-sm text-muted-foreground">
                        Tu win rate, profits y predicciones son públicas. Demuestra tu skill.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <Link href="/social">
                    <Button size="lg" className="bg-gradient-to-r from-electric-blue to-primary">
                      Explorar Comunidad
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Preview de posts */}
              <div className="space-y-4">
                <Card className="glass-card">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-fire-orange flex items-center justify-center text-sm font-bold">
                        CR
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground">CryptoRey</span>
                          <Badge variant="outline" className="text-[10px] border-neon-green text-neon-green">
                            92% Win
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          ETH va a romper los $4k esta semana. All in en SÍ al 62%.
                        </p>
                        <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1 text-neon-green">
                            <TrendingUp className="h-3 w-3" /> Posición: SÍ
                          </span>
                          <span>247 likes</span>
                          <span>hace 2h</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-electric-blue to-neon-green flex items-center justify-center text-sm font-bold">
                        DF
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground">DeFiDegen</span>
                          <Badge variant="outline" className="text-[10px] border-fire-orange text-fire-orange">
                            TOP 10
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          La liga de esta semana está imposible. 3 acertadas de 5. Vamos por el comeback.
                        </p>
                        <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                          <span>89 likes</span>
                          <span>hace 4h</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-fire-orange to-primary flex items-center justify-center text-sm font-bold">
                        MX
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground">MaxProfit</span>
                          <Badge variant="outline" className="text-[10px]">
                            Verificado
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          Acabo de dropear una carta LEGENDARIA del mercado de Trump. Ofrezcan.
                        </p>
                        <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                          <span>512 likes</span>
                          <span>hace 6h</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-background to-fire-orange/10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-primary/20 blur-[100px]" />

          <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-fire-orange animate-pulse-glow mb-8">
              <Flame className="h-10 w-10 text-primary-foreground" />
            </div>
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">¿Listo para apostar?</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Únete a miles de apostadores que ya están ganando (y perdiendo) en la plataforma de predicciones más hot
              de Web3.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/mercados">
                <Button size="lg" className="bg-gradient-to-r from-primary to-fire-orange text-lg px-8">
                  Explorar Mercados
                </Button>
              </Link>
              <Link href="/proponer">
                <Button size="lg" variant="outline" className="neon-border bg-transparent text-lg px-8">
                  <Sparkles className="mr-2 h-5 w-5" />
                  Proponer Apuesta
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-fire-orange">
                  <Flame className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-gradient">HornyBets</span>
              </div>
              <p className="text-sm text-muted-foreground">
                La plataforma descentralizada de predicciones más caliente de Web3.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Mercados</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/mercados" className="hover:text-primary">
                    Todos
                  </Link>
                </li>
                <li>
                  <Link href="/flash" className="hover:text-primary">
                    Flash
                  </Link>
                </li>
                <li>
                  <Link href="/ligas" className="hover:text-primary">
                    Ligas
                  </Link>
                </li>
                <li>
                  <Link href="/cartas" className="hover:text-primary">
                    Cartas
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Comunidad</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/social" className="hover:text-primary">
                    Feed
                  </Link>
                </li>
                <li>
                  <Link href="/ranking" className="hover:text-primary">
                    Ranking
                  </Link>
                </li>
                <li>
                  <Link href="/proponer" className="hover:text-primary">
                    Proponer Apuesta
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/terminos" className="hover:text-primary">
                    Términos
                  </Link>
                </li>
                <li>
                  <Link href="/privacidad" className="hover:text-primary">
                    Privacidad
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            © 2026 HornyBets. Idea Desarrollada por Tibu Cualquier demanda contactar con el. Apuesta responsablemente.
          </div>
        </div>
      </footer>
    </div>
  )
}
