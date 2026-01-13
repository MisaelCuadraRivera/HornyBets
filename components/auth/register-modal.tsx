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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Wallet, Loader2, AlertCircle, CheckCircle2, Mail, Phone, User as UserIcon } from "lucide-react"
import { useWallet } from "@/lib/wallet/context"
import { useAuth } from "@/lib/auth/context"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

const registerSchema = z.object({
  full_name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(10, "Teléfono inválido").optional().or(z.literal("")),
  username: z.string()
    .min(3, "Username debe tener al menos 3 caracteres")
    .regex(/^[a-zA-Z0-9_]+$/, "Username solo puede contener letras, números y guiones bajos"),
})

type RegisterFormData = z.infer<typeof registerSchema>

interface RegisterModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess?: () => void
}

export function RegisterModal({ open, onOpenChange, onSuccess }: RegisterModalProps) {
  const { address, isConnected, connect } = useWallet()
  const { refreshUser } = useAuth()
  const [step, setStep] = useState<"connect" | "form" | "sign" | "success">("connect")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    reset,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  const [formData, setFormData] = useState<RegisterFormData | null>(null)

  const handleConnect = async () => {
    if (!isConnected) {
      await connect()
      if (address) {
        setStep("form")
      }
    } else {
      setStep("form")
    }
  }

  const onSubmit = async (data: RegisterFormData) => {
    if (!address) {
      setError("Primero debes conectar tu wallet")
      return
    }

    // Guardar datos del formulario
    setFormData(data)
    setStep("sign")
    setError(null)
  }

  const handleSign = async () => {
    if (!address) {
      setError("Wallet no conectada")
      return
    }

    if (!formData) {
      setError("Datos del formulario no encontrados")
      setStep("form")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      // Obtener nonce para registro
      const nonceRes = await fetch("/api/auth/nonce?type=register", {
        credentials: "include" // Incluir cookies
      })
      if (!nonceRes.ok) throw new Error("No se pudo obtener nonce")
      const { nonce, message } = await nonceRes.json()

      // Solicitar firma
      if (!window.ethereum) {
        throw new Error("Wallet no disponible")
      }

      const signature = await window.ethereum.request({
        method: "personal_sign",
        params: [message, address],
      }) as string

      if (!signature) {
        throw new Error("Firma cancelada")
      }

      // Registrar usuario usando los datos guardados
      // Enviar también el mensaje para que el servidor pueda verificar exactamente lo que se firmó
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // Incluir cookies
        body: JSON.stringify({
          wallet_address: address,
          signature,
          nonce,
          message, // Enviar el mensaje también para verificación
          full_name: formData.full_name,
          email: formData.email,
          phone: formData.phone || undefined,
          username: formData.username,
        }),
      })

      const result = await res.json()

      if (!res.ok) {
        throw new Error(result.error || "Error al registrar")
      }

      // Refrescar usuario
      await refreshUser()
      setStep("success")
      
      setTimeout(() => {
        onOpenChange(false)
        setStep("connect")
        reset()
        setFormData(null)
        if (onSuccess) onSuccess()
      }, 2000)
    } catch (error) {
      setError(error instanceof Error ? error.message : "Error desconocido")
      setStep("form")
    } finally {
      setIsLoading(false)
    }
  }

  const handleClose = () => {
    if (!isLoading) {
      onOpenChange(false)
      setStep("connect")
      reset()
      setError(null)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserIcon className="h-5 w-5 text-primary" />
            {step === "connect" && "Crear Cuenta"}
            {step === "form" && "Completa tu Perfil"}
            {step === "sign" && "Firmar Registro"}
            {step === "success" && "¡Bienvenido!"}
          </DialogTitle>
          <DialogDescription>
            {step === "connect" && "Conecta tu wallet para empezar a crear tu cuenta en HornyBets."}
            {step === "form" && "Completa tus datos para crear tu cuenta."}
            {step === "sign" && "Firma el mensaje con tu wallet para completar el registro."}
            {step === "success" && "Tu cuenta ha sido creada exitosamente."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {step === "connect" && (
            <>
              <div className="rounded-lg bg-secondary/50 p-4 text-sm text-muted-foreground">
                <p className="mb-2 font-medium text-foreground">Pasos para registrarte:</p>
                <ol className="list-decimal list-inside space-y-1">
                  <li>Conecta tu wallet</li>
                  <li>Completa tus datos personales</li>
                  <li>Firma el mensaje de registro</li>
                  <li>¡Empieza a apostar!</li>
                </ol>
              </div>

              <Button 
                onClick={handleConnect} 
                className="w-full bg-gradient-to-r from-primary to-fire-orange" 
                size="lg"
              >
                <Wallet className="mr-2 h-4 w-4" />
                Conectar Wallet
              </Button>
            </>
          )}

          {step === "form" && (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="full_name">Nombre Completo *</Label>
                <Input
                  id="full_name"
                  {...register("full_name")}
                  placeholder="Juan Pérez"
                  disabled={isLoading}
                />
                {errors.full_name && (
                  <p className="text-xs text-destructive">{errors.full_name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder="juan@ejemplo.com"
                  disabled={isLoading}
                />
                {errors.email && (
                  <p className="text-xs text-destructive">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Teléfono (Opcional)</Label>
                <Input
                  id="phone"
                  type="tel"
                  {...register("phone")}
                  placeholder="+34 600 000 000"
                  disabled={isLoading}
                />
                {errors.phone && (
                  <p className="text-xs text-destructive">{errors.phone.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="username">Nombre de Usuario *</Label>
                <Input
                  id="username"
                  {...register("username")}
                  placeholder="juanperez"
                  disabled={isLoading}
                />
                <p className="text-xs text-muted-foreground">
                  Solo letras, números y guiones bajos. Mínimo 3 caracteres.
                </p>
                {errors.username && (
                  <p className="text-xs text-destructive">{errors.username.message}</p>
                )}
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3">
                <div className="flex items-center gap-2 text-sm">
                  <Wallet className="h-4 w-4 text-primary" />
                  <span className="font-mono text-xs">{address}</span>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-primary to-fire-orange"
                size="lg"
              >
                Continuar
              </Button>
            </form>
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
                  Ahora necesitas firmar un mensaje con tu wallet para completar el registro de forma segura.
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
                    Firmar y Registrar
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
              <h3 className="text-lg font-semibold text-foreground mb-2">¡Cuenta creada exitosamente!</h3>
              <p className="text-sm text-muted-foreground">Ya puedes empezar a apostar en HornyBets.</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
