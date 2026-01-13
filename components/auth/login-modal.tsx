"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Wallet, Loader2, AlertCircle, CheckCircle2 } from "lucide-react"
import { useWallet } from "@/lib/wallet/context"
import { useAuth } from "@/lib/auth/context"

interface LoginModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function LoginModal({ open, onOpenChange }: LoginModalProps) {
  const { address, isConnected, connect } = useWallet()
  const { login, isLoading, error, isAuthenticated } = useAuth()
  const [step, setStep] = useState<"connect" | "sign" | "success">("connect")

  const handleConnect = async () => {
    if (!isConnected) {
      await connect()
      if (address) {
        setStep("sign")
      }
    } else {
      setStep("sign")
    }
  }

  const handleSign = async () => {
    if (!address) return
    try {
      await login(address)
      setStep("success")
      setTimeout(() => {
        onOpenChange(false)
        setStep("connect")
      }, 2000)
    } catch (error) {
      // Error manejado por el hook
    }
  }

  const handleClose = () => {
    if (!isLoading) {
      onOpenChange(false)
      setStep("connect")
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5 text-primary" />
            {step === "connect" && "Conectar Wallet"}
            {step === "sign" && "Iniciar Sesión"}
            {step === "success" && "¡Bienvenido!"}
          </DialogTitle>
          <DialogDescription>
            {step === "connect" &&
              "Conecta tu wallet para iniciar sesión en tu cuenta existente."}
            {step === "sign" &&
              "Firma el mensaje con tu wallet para autenticarte de forma segura."}
            {step === "success" && "Sesión iniciada exitosamente."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {step === "connect" && (
            <>
              <div className="rounded-lg bg-secondary/50 p-4 text-sm text-muted-foreground">
                <p className="mb-2 font-medium text-foreground">Pasos:</p>
                <ol className="list-decimal list-inside space-y-1">
                  <li>Conecta tu wallet (MetaMask, WalletConnect, etc.)</li>
                  <li>Firma un mensaje para autenticarte</li>
                  <li>¡Empieza a apostar!</li>
                </ol>
              </div>

              {!isConnected ? (
                <Button onClick={handleConnect} className="w-full bg-gradient-to-r from-primary to-fire-orange" size="lg">
                  <Wallet className="mr-2 h-4 w-4" />
                  Conectar Wallet
                </Button>
              ) : (
                <Button onClick={() => setStep("sign")} className="w-full bg-gradient-to-r from-primary to-fire-orange" size="lg">
                  Continuar
                </Button>
              )}
            </>
          )}

          {step === "sign" && (
            <>
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-fire-orange flex items-center justify-center text-sm font-bold">
                    {address?.slice(2, 4).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Wallet conectada</p>
                    <p className="text-xs font-mono text-muted-foreground">{address}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Ahora necesitas firmar un mensaje con tu wallet para autenticarte de forma segura.
                </p>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button
                onClick={handleSign}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-primary to-fire-orange"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Esperando firma...
                  </>
                ) : (
                  <>
                    <Wallet className="mr-2 h-4 w-4" />
                    Firmar y Autenticar
                  </>
                )}
              </Button>
            </>
          )}

          {step === "success" && (
            <div className="text-center py-4">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-neon-green/20">
                <CheckCircle2 className="h-8 w-8 text-neon-green" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">¡Sesión iniciada!</h3>
              <p className="text-sm text-muted-foreground">Bienvenido de vuelta a HornyBets.</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
