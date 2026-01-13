"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Flame, Wallet, Menu, X, LogOut, Copy, Check, Bell, User, Trophy, Layers, Zap, Users } from "lucide-react"
import { useState, useEffect } from "react"
import { useWallet } from "@/lib/wallet/context"
import { useAuth } from "@/lib/auth/context"
import { LoginModal } from "@/components/auth/login-modal"
import { RegisterModal } from "@/components/auth/register-modal"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [loginModalOpen, setLoginModalOpen] = useState(false)
  const [registerModalOpen, setRegisterModalOpen] = useState(false)
  const { address, isConnected, isConnecting, connect, disconnect } = useWallet()
  const { isAuthenticated, login, logout, user, isLoading: authLoading } = useAuth()
  
  // Debug: Log cuando cambia el estado de autenticación
  useEffect(() => {
    console.log("🔵 Header - Estado de autenticación:", {
      isAuthenticated,
      authLoading,
      hasUser: !!user,
      username: user?.username,
      userId: user?.id,
    })
    
    // Si hay usuario pero isAuthenticated es false, forzar refresh
    if (user && !isAuthenticated && !authLoading) {
      console.log("⚠️ Header detectó inconsistencia: hay usuario pero no autenticado. Forzando refresh...")
    }
  }, [isAuthenticated, authLoading, user])

  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleLogin = async () => {
    if (!address) {
      await connect()
      return
    }
    try {
      await login(address)
    } catch (error) {
      console.error("Error en login:", error)
    }
  }

  const handleLogout = async () => {
    await logout()
    disconnect()
  }

  const truncatedAddress = address ? `${address.slice(0, 6)}...${address.slice(-4)}` : ""

  const navItems = [
    { href: "/mercados", label: "Mercados", icon: Layers },
    { href: "/ligas", label: "Ligas", icon: Trophy },
    { href: "/flash", label: "Flash", icon: Zap },
    { href: "/social", label: "Social", icon: Users },
    { href: "/ranking", label: "Ranking", icon: Trophy },
    { href: "/cartas", label: "Cartas", icon: Flame },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-fire-orange animate-pulse-glow">
              <Flame className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-gradient">HornyBets</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {isAuthenticated && (
            <>
              <Link href="/notificaciones">
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    3
                  </span>
                </Button>
              </Link>
              <Link href="/perfil">
                <Button variant="ghost" size="icon">
                  <User className="h-5 w-5" />
                </Button>
              </Link>
            </>
          )}

          {/* Mostrar dropdown de wallet si está conectado O si está autenticado (para mostrar opciones de sesión) */}
          {(isConnected || isAuthenticated) ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="hidden neon-border sm:flex bg-transparent">
                  <Wallet className="mr-2 h-4 w-4" />
                  {isConnected ? truncatedAddress : (user?.username || user?.email || "Usuario")}
                  {isAuthenticated && (
                    <span className="ml-2 h-2 w-2 rounded-full bg-neon-green"></span>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {isAuthenticated ? (
                  <>
                    <DropdownMenuItem asChild>
                      <Link href="/perfil" className="flex items-center">
                        <User className="mr-2 h-4 w-4" />
                        Mi Perfil
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/portfolio" className="flex items-center">
                        <Layers className="mr-2 h-4 w-4" />
                        Portafolio
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={copyAddress}>
                      {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                      {copied ? "¡Copiado!" : "Copiar Dirección"}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem disabled className="text-neon-green">
                      <Check className="mr-2 h-4 w-4" />
                      Sesión activa
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                      <LogOut className="mr-2 h-4 w-4" />
                      Cerrar sesión
                    </DropdownMenuItem>
                  </>
                ) : (
                  <>
                    {isConnected && (
                      <>
                        <DropdownMenuItem asChild>
                          <Link href="/portfolio" className="flex items-center">
                            <Layers className="mr-2 h-4 w-4" />
                            Portafolio
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={copyAddress}>
                          {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                          {copied ? "¡Copiado!" : "Copiar Dirección"}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                      </>
                    )}
                    <DropdownMenuItem onClick={() => setLoginModalOpen(true)} disabled={authLoading} className="text-primary">
                      <Wallet className="mr-2 h-4 w-4" />
                      {authLoading ? "Autenticando..." : "Iniciar sesión"}
                    </DropdownMenuItem>
                    {isConnected && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                          <LogOut className="mr-2 h-4 w-4" />
                          Desconectar
                        </DropdownMenuItem>
                      </>
                    )}
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            // Solo mostrar botones de login/registro cuando NO esté cargando la autenticación
            // Esto evita el "flash" de los botones durante la verificación inicial
            !authLoading && (
              <div className="hidden sm:flex items-center gap-2">
                <Button
                  variant="outline"
                  onClick={() => setLoginModalOpen(true)}
                  disabled={isConnecting}
                >
                  Iniciar Sesión
                </Button>
                <Button
                  className="bg-gradient-to-r from-primary to-fire-orange hover:opacity-90 transition-opacity"
                  onClick={() => setRegisterModalOpen(true)}
                  disabled={isConnecting}
                >
                  <Wallet className="mr-2 h-4 w-4" />
                  Crear Cuenta
                </Button>
              </div>
            )
          )}

          <LoginModal open={loginModalOpen} onOpenChange={setLoginModalOpen} />
          <RegisterModal 
            open={registerModalOpen} 
            onOpenChange={setRegisterModalOpen}
            onSuccess={() => {
              setRegisterModalOpen(false)
            }}
          />

          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border lg:hidden">
          <nav className="flex flex-col gap-1 p-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
            <div className="my-2 border-t border-border" />
            <Link
              href="/proponer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-primary hover:bg-primary/10"
            >
              Proponer Apuesta
            </Link>
            {isConnected ? (
              <>
                {!isAuthenticated && (
                  <>
                    <Button
                      variant="outline"
                      className="mt-2 w-full"
                      onClick={() => setLoginModalOpen(true)}
                      disabled={authLoading}
                    >
                      Iniciar Sesión
                    </Button>
                    <Button
                      className="mt-2 w-full bg-gradient-to-r from-primary to-fire-orange"
                      onClick={() => setRegisterModalOpen(true)}
                      disabled={authLoading}
                    >
                      <Wallet className="mr-2 h-4 w-4" />
                      Crear Cuenta
                    </Button>
                  </>
                )}
                <Button variant="outline" className="mt-2 w-full bg-transparent" onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  {isAuthenticated ? "Cerrar sesión" : "Desconectar"} ({truncatedAddress})
                </Button>
              </>
            ) : (
              // Solo mostrar botones de login/registro cuando NO esté cargando la autenticación
              !authLoading && (
                <>
                  <Button
                    variant="outline"
                    className="mt-2 w-full"
                    onClick={() => setLoginModalOpen(true)}
                    disabled={isConnecting}
                  >
                    Iniciar Sesión
                  </Button>
                  <Button
                    className="mt-2 w-full bg-gradient-to-r from-primary to-fire-orange"
                    onClick={() => setRegisterModalOpen(true)}
                    disabled={isConnecting}
                  >
                    <Wallet className="mr-2 h-4 w-4" />
                    Crear Cuenta
                  </Button>
                </>
              )
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
