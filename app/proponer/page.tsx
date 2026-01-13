"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sparkles, Send, Plus, X, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"
import { useWallet } from "@/lib/wallet/context"
import { useAuth } from "@/lib/auth/context"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import type { MarketType } from "@/lib/db/types"

interface Category {
  id: string
  name: string
  slug: string
}

interface LadderOption {
  label: string
  min_value?: number
  max_value?: number
}

interface MultiOutcomeOption {
  label: string
  description?: string
}

export default function ProponerPage() {
  const router = useRouter()
  const { address, isConnected, connect } = useWallet()
  const { isAuthenticated } = useAuth()
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  // Form fields
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [categorySlug, setCategorySlug] = useState("")
  const [marketType, setMarketType] = useState<MarketType>("binary")
  const [resolutionSource, setResolutionSource] = useState("")
  const [resolutionDate, setResolutionDate] = useState("")
  
  // Flash market fields
  const [isFlash, setIsFlash] = useState(false)
  const [flashDuration, setFlashDuration] = useState(30)
  
  // Ladder market fields
  const [ladderOptions, setLadderOptions] = useState<LadderOption[]>([
    { label: "", min_value: undefined, max_value: undefined }
  ])
  
  // Multi-outcome fields
  const [multiOutcomes, setMultiOutcomes] = useState<MultiOutcomeOption[]>([
    { label: "", description: "" }
  ])
  
  // Closest wins fields
  const [targetValue, setTargetValue] = useState("")
  const [targetUnit, setTargetUnit] = useState("")

  useEffect(() => {
    // Fetch categories
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error("Error fetching categories:", err))
  }, [])

  const addLadderOption = () => {
    setLadderOptions([...ladderOptions, { label: "", min_value: undefined, max_value: undefined }])
  }

  const removeLadderOption = (index: number) => {
    setLadderOptions(ladderOptions.filter((_, i) => i !== index))
  }

  const updateLadderOption = (index: number, field: keyof LadderOption, value: string | number | undefined) => {
    const updated = [...ladderOptions]
    updated[index] = { ...updated[index], [field]: value }
    setLadderOptions(updated)
  }

  const addMultiOutcome = () => {
    setMultiOutcomes([...multiOutcomes, { label: "", description: "" }])
  }

  const removeMultiOutcome = (index: number) => {
    setMultiOutcomes(multiOutcomes.filter((_, i) => i !== index))
  }

  const updateMultiOutcome = (index: number, field: keyof MultiOutcomeOption, value: string) => {
    const updated = [...multiOutcomes]
    updated[index] = { ...updated[index], [field]: value }
    setMultiOutcomes(updated)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!isAuthenticated || !address) {
      toast.error("Debes estar autenticado para proponer un mercado")
      return
    }

    if (!title || !categorySlug || !resolutionSource || !resolutionDate) {
      toast.error("Por favor completa todos los campos requeridos")
      return
    }

    // Validate market type specific fields
    if (marketType === "ladder" && ladderOptions.some(opt => !opt.label)) {
      toast.error("Todas las opciones de escalera deben tener un label")
      return
    }

    if (marketType === "multi_outcome" && multiOutcomes.some(opt => !opt.label)) {
      toast.error("Todas las opciones deben tener un label")
      return
    }

    if (isFlash && (!flashDuration || flashDuration < 5 || flashDuration > 60)) {
      toast.error("La duración del flash debe estar entre 5 y 60 minutos")
      return
    }

    setSubmitting(true)

    try {
      const marketData: any = {
        title,
        description,
        category_slug: categorySlug,
        resolution_source: resolutionSource,
        resolution_date: new Date(resolutionDate).toISOString(),
        creator_address: address,
        market_type: marketType,
      }

      if (isFlash || marketType === "flash") {
        marketData.is_flash = true
        marketData.flash_duration_minutes = flashDuration
        // Calculate end time
        const startTime = new Date()
        const endTime = new Date(startTime.getTime() + flashDuration * 60 * 1000)
        marketData.flash_end_time = endTime.toISOString()
        marketData.resolution_date = endTime.toISOString()
      }

      if (marketType === "ladder" && ladderOptions.length > 0) {
        marketData.ladder_options = ladderOptions.filter(opt => opt.label)
      }

      if (marketType === "multi_outcome" && multiOutcomes.length > 0) {
        marketData.multi_outcomes = multiOutcomes.filter(opt => opt.label)
      }

      if (marketType === "closest_wins" && targetValue) {
        marketData.target_value = parseFloat(targetValue)
        marketData.target_unit = targetUnit
      }

      const response = await fetch("/api/markets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(marketData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Error al crear el mercado")
      }

      toast.success("¡Mercado creado exitosamente!")
      
      // Reset form
      setTitle("")
      setDescription("")
      setCategorySlug("")
      setMarketType("binary")
      setResolutionSource("")
      setResolutionDate("")
      setIsFlash(false)
      setFlashDuration(30)
      setLadderOptions([{ label: "", min_value: undefined, max_value: undefined }])
      setMultiOutcomes([{ label: "", description: "" }])
      setTargetValue("")
      setTargetUnit("")

      // Redirect to market detail
      setTimeout(() => {
        router.push(`/markets/${data.id}`)
      }, 1500)
    } catch (error: any) {
      console.error("Error creating market:", error)
      toast.error(error.message || "Error al crear el mercado")
    } finally {
      setSubmitting(false)
    }
  }

  const renderMarketTypeFields = () => {
    switch (marketType) {
      case "ladder":
        return (
          <div className="space-y-4">
            <Label>Opciones de Escalera</Label>
            <p className="text-xs text-muted-foreground mb-3">
              Define los rangos de valores para la escalera de probabilidad
            </p>
            {ladderOptions.map((option, index) => (
              <div key={index} className="flex gap-2 items-start">
                <div className="flex-1 space-y-2">
                  <Input
                    placeholder="Label (ej: < $45k)"
                    value={option.label}
                    onChange={(e) => updateLadderOption(index, "label", e.target.value)}
                    required
                  />
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="Min (opcional)"
                      value={option.min_value ?? ""}
                      onChange={(e) => updateLadderOption(index, "min_value", e.target.value ? parseFloat(e.target.value) : undefined)}
                    />
                    <Input
                      type="number"
                      placeholder="Max (opcional)"
                      value={option.max_value ?? ""}
                      onChange={(e) => updateLadderOption(index, "max_value", e.target.value ? parseFloat(e.target.value) : undefined)}
                    />
                  </div>
                </div>
                {ladderOptions.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeLadderOption(index)}
                    className="mt-8"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
            <Button type="button" variant="outline" onClick={addLadderOption} className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Agregar Opción
            </Button>
          </div>
        )

      case "multi_outcome":
        return (
          <div className="space-y-4">
            <Label>Opciones del Mercado</Label>
            <p className="text-xs text-muted-foreground mb-3">
              Define las múltiples opciones posibles para este mercado
            </p>
            {multiOutcomes.map((outcome, index) => (
              <div key={index} className="flex gap-2 items-start">
                <div className="flex-1 space-y-2">
                  <Input
                    placeholder="Nombre de la opción"
                    value={outcome.label}
                    onChange={(e) => updateMultiOutcome(index, "label", e.target.value)}
                    required
                  />
                  <Textarea
                    placeholder="Descripción (opcional)"
                    value={outcome.description || ""}
                    onChange={(e) => updateMultiOutcome(index, "description", e.target.value)}
                    rows={2}
                  />
                </div>
                {multiOutcomes.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeMultiOutcome(index)}
                    className="mt-8"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
            <Button type="button" variant="outline" onClick={addMultiOutcome} className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Agregar Opción
            </Button>
          </div>
        )

      case "closest_wins":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Valor Objetivo</Label>
                <Input
                  type="number"
                  placeholder="Ej: 50000"
                  value={targetValue}
                  onChange={(e) => setTargetValue(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Unidad</Label>
                <Input
                  placeholder="Ej: USD, BTC, etc."
                  value={targetUnit}
                  onChange={(e) => setTargetUnit(e.target.value)}
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              El ganador será quien más se acerque al valor objetivo
            </p>
          </div>
        )

      case "flash":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Duración (minutos)</Label>
              <Input
                type="number"
                min="5"
                max="60"
                value={flashDuration}
                onChange={(e) => setFlashDuration(parseInt(e.target.value) || 30)}
                required
              />
              <p className="text-xs text-muted-foreground">
                El mercado se resolverá automáticamente después de {flashDuration} minutos
              </p>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-4 py-2 text-sm font-medium text-primary mb-4">
            <Sparkles className="h-4 w-4" />
            Crea tu Mercado
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-3">
            Propón tu <span className="text-gradient">Apuesta</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Crea un nuevo mercado de predicción. Elige el tipo de mercado y completa todos los detalles.
          </p>
        </div>

        <Card className="neon-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Nuevo Mercado
            </CardTitle>
            <CardDescription>Completa el formulario para crear tu mercado de predicción</CardDescription>
          </CardHeader>
          <CardContent>
            {!isAuthenticated ? (
              <div className="text-center py-8">
                <div className="mb-4 mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                  <AlertCircle className="h-8 w-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground mb-4">Debes iniciar sesión para crear un mercado</p>
                <Button onClick={() => router.push("/")} className="bg-gradient-to-r from-primary to-fire-orange">
                  Ir a Iniciar Sesión
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Título del Mercado *</Label>
                  <Input
                    id="title"
                    placeholder="Ej: ¿Bitcoin superará $100,000 antes de 2026?"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    maxLength={500}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Categoría *</Label>
                  <Select value={categorySlug} onValueChange={setCategorySlug} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona una categoría" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.slug}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="market_type">Tipo de Mercado *</Label>
                  <Select value={marketType} onValueChange={(value) => setMarketType(value as MarketType)} required>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="binary">Clásico (SÍ/NO)</SelectItem>
                      <SelectItem value="ladder">Escalera (Rangos)</SelectItem>
                      <SelectItem value="closest_wins">Closest Wins</SelectItem>
                      <SelectItem value="multi_outcome">Multi-Opción</SelectItem>
                      <SelectItem value="flash">Flash (5-60 min)</SelectItem>
                      <SelectItem value="deck">Cartas/Deck</SelectItem>
                      <SelectItem value="creator">Batalla de Narrativas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {renderMarketTypeFields()}

                {(marketType !== "flash" && !isFlash) && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="description">Descripción</Label>
                      <Textarea
                        id="description"
                        placeholder="Describe brevemente de qué trata el mercado..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={3}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="resolution_source">Fuente de Resolución *</Label>
                      <Textarea
                        id="resolution_source"
                        placeholder="¿Cómo se determinará el resultado? Sé específico y claro..."
                        value={resolutionSource}
                        onChange={(e) => setResolutionSource(e.target.value)}
                        rows={3}
                        required
                      />
                      <p className="text-xs text-muted-foreground">
                        Especifica claramente cómo se resolverá este mercado para evitar disputas
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="resolution_date">Fecha de Resolución *</Label>
                      <Input
                        id="resolution_date"
                        type="datetime-local"
                        value={resolutionDate}
                        onChange={(e) => setResolutionDate(e.target.value)}
                        required
                        min={new Date().toISOString().slice(0, 16)}
                      />
                    </div>
                  </>
                )}

                {marketType !== "flash" && (
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="is_flash"
                      checked={isFlash}
                      onChange={(e) => setIsFlash(e.target.checked)}
                      className="rounded border-gray-300"
                    />
                    <Label htmlFor="is_flash" className="cursor-pointer">
                      Convertir en mercado Flash (se resolverá en minutos)
                    </Label>
                  </div>
                )}

                {isFlash && marketType !== "flash" && (
                  <div className="space-y-2">
                    <Label>Duración del Flash (minutos)</Label>
                    <Input
                      type="number"
                      min="5"
                      max="60"
                      value={flashDuration}
                      onChange={(e) => setFlashDuration(parseInt(e.target.value) || 30)}
                      required
                    />
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-fire-orange"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Creando Mercado...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Crear Mercado
                    </>
                  )}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
