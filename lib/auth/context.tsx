"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, useCallback } from "react"

interface AuthState {
  isAuthenticated: boolean
  isLoading: boolean
  user: any | null
  error: string | null
}

interface AuthContextType extends AuthState {
  login: (address: string) => Promise<void>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

// Variable global para prevenir múltiples verificaciones en React Strict Mode
let globalAuthVerified = false

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // Intentar recuperar estado inicial de localStorage (solo para persistencia visual)
  const getInitialState = (): AuthState => {
    if (typeof window === "undefined") {
      return {
        isAuthenticated: false,
        isLoading: true,
        user: null,
        error: null,
      }
    }
    
    // No usar localStorage para seguridad, solo para debug
    // El estado real viene del servidor
    return {
      isAuthenticated: false,
      isLoading: true,
      user: null,
      error: null,
    }
  }
  
  const [state, setState] = useState<AuthState>(getInitialState)
  
  // Debug: Log cuando cambia el estado
  useEffect(() => {
    console.log("🟢 AuthProvider - Estado actualizado:", {
      isAuthenticated: state.isAuthenticated,
      isLoading: state.isLoading,
      hasUser: !!state.user,
      username: state.user?.username,
    })
  }, [state.isAuthenticated, state.isLoading, state.user])

  const refreshUser = useCallback(async () => {
    const requestId = Math.random().toString(36).substring(7)
    console.log(`🔄 [${requestId}] Refrescando usuario...`)
    setState((prev) => ({ ...prev, isLoading: true, error: null }))
    try {
      const res = await fetch("/api/auth/me", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
        headers: {
          "Cache-Control": "no-cache",
          "Pragma": "no-cache",
        },
      })
      console.log(`📡 [${requestId}] Respuesta de /api/auth/me:`, res.status, res.ok, res.statusText)
      
      if (!res.ok) {
        console.log(`❌ [${requestId}] No autenticado - Status:`, res.status)
        setState((prev) => {
          console.log(`🔴 [${requestId}] Actualizando estado a NO autenticado`)
          return { 
            ...prev, 
            isAuthenticated: false, 
            user: null,
            isLoading: false 
          }
        })
        return
      }
      const data = await res.json()
      console.log(`✅ [${requestId}] Usuario autenticado:`, data.authenticated, data.user?.username || data.user?.email)
      
      if (data.authenticated && data.user) {
        console.log(`✅✅ [${requestId}] Actualizando estado a AUTENTICADO`)
        // FORZAR actualización del estado inmediatamente
        setState({
          isAuthenticated: true,
          isLoading: false,
          user: data.user,
          error: null,
        })
        console.log(`✅✅✅ [${requestId}] Estado FORZADO a autenticado - Usuario:`, data.user.username || data.user.email)
      } else {
        console.log(`⚠️ [${requestId}] Datos incompletos en respuesta:`, data)
        setState((prev) => {
          // Solo actualizar si realmente no está autenticado
          if (!prev.isAuthenticated) {
            return prev
          }
          return {
            isAuthenticated: false,
            isLoading: false,
            user: null,
            error: null,
          }
        })
      }
    } catch (error) {
      console.error(`❌ [${requestId}] Error refrescando usuario:`, error)
      setState((prev) => ({ 
        ...prev, 
        isAuthenticated: false, 
        user: null, 
        isLoading: false,
        error: null
      }))
    }
  }, [])

  // Verificar sesión INMEDIATAMENTE al montar - SOLO UNA VEZ
  useEffect(() => {
    console.log("🚀 AuthProvider montado, verificando sesión...", { 
      globalAuthVerified,
      currentState: state.isAuthenticated 
    })
    
    // SIEMPRE verificar la sesión al montar
    // La cookie es la fuente de verdad, no el estado local
    let mounted = true
    
    // Pequeño delay para asegurar que el componente está completamente montado
    const timer = setTimeout(() => {
      refreshUser().then(() => {
        if (mounted) {
          globalAuthVerified = true
          console.log("✅ Verificación inicial completada")
        }
      })
    }, 100) // 100ms delay para evitar race conditions
    
    return () => {
      mounted = false
      clearTimeout(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // SOLO al montar, NO incluir refreshUser en deps para evitar loops

  const login = useCallback(async (address: string) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }))
    
    try {
      // Obtener nonce
      const nonceRes = await fetch("/api/auth/nonce", {
        credentials: "include"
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
        throw new Error("Firma cancelada por el usuario")
      }

      // Enviar firma al servidor
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ 
          wallet_address: address, 
          signature, 
          nonce 
        }),
      })

      const data = await res.json()
      
      if (!res.ok) {
        throw new Error(data.error || "No se pudo iniciar sesión")
      }

      // Refrescar usuario después del login exitoso
      await refreshUser()
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Error desconocido"
      setState((prev) => ({
        ...prev,
        isAuthenticated: false,
        user: null,
        error: errorMessage,
        isLoading: false,
      }))
      throw error
    }
  }, [refreshUser])

  const logout = useCallback(async () => {
    await fetch("/api/auth/logout", { 
      method: "POST",
      credentials: "include"
    })
    setState({ isAuthenticated: false, isLoading: false, user: null, error: null })
  }, [])

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
