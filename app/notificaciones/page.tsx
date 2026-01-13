"use client"

import { Header } from "@/components/layout/header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bell, Check, Heart, MessageCircle, Trophy, Swords, TrendingUp, Users, Sparkles } from "lucide-react"
import { useState, useEffect } from "react"
import { useWallet } from "@/lib/wallet/context"
import Link from "next/link"
import type { Notification } from "@/lib/db/types"

export default function NotificationsPage() {
  const { address, isConnected } = useWallet()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (isConnected && address) {
      fetchNotifications()
    }
  }, [isConnected, address])

  const fetchNotifications = async () => {
    if (!address) return
    setLoading(true)
    try {
      const res = await fetch(`/api/notifications?wallet=${address}`)
      const data = await res.json()
      setNotifications(data.notifications || [])
    } catch (error) {
      console.error("Error fetching notifications:", error)
    } finally {
      setLoading(false)
    }
  }

  const markAsRead = async (notificationId: string) => {
    if (!address) return
    try {
      await fetch("/api/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notification_id: notificationId, wallet_address: address }),
      })
      setNotifications((prev) =>
        prev.map((n) => (n.id === notificationId ? { ...n, is_read: true } : n))
      )
    } catch (error) {
      console.error("Error marking notification as read:", error)
    }
  }

  const markAllAsRead = async () => {
    if (!address) return
    const unread = notifications.filter((n) => !n.is_read)
    await Promise.all(unread.map((n) => markAsRead(n.id)))
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "follow":
        return <Users className="h-4 w-4 text-electric-blue" />
      case "like":
        return <Heart className="h-4 w-4 text-primary" />
      case "comment":
        return <MessageCircle className="h-4 w-4 text-electric-blue" />
      case "market_resolved":
        return <Trophy className="h-4 w-4 text-neon-green" />
      case "league_update":
        return <Trophy className="h-4 w-4 text-fire-orange" />
      case "battle_challenge":
        return <Swords className="h-4 w-4 text-fire-orange" />
      case "card_drop":
        return <Sparkles className="h-4 w-4 text-primary" />
      default:
        return <Bell className="h-4 w-4 text-muted-foreground" />
    }
  }

  const unreadCount = notifications.filter((n) => !n.is_read).length

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="text-center py-12">
              <Bell className="h-12 w-12 mx-auto mb-4 opacity-50 text-muted-foreground" />
              <p className="text-muted-foreground">Conecta tu wallet para ver tus notificaciones</p>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
              <Bell className="h-8 w-8" />
              Notificaciones
            </h1>
            {unreadCount > 0 && (
              <p className="text-muted-foreground mt-1">
                {unreadCount} {unreadCount === 1 ? "no leída" : "no leídas"}
              </p>
            )}
          </div>
          {unreadCount > 0 && (
            <Button variant="outline" onClick={markAllAsRead} className="neon-border bg-transparent">
              <Check className="h-4 w-4 mr-2" />
              Marcar todas como leídas
            </Button>
          )}
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
          </div>
        ) : notifications.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12 text-muted-foreground">
              <Bell className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No tienes notificaciones</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {notifications.map((notification) => (
              <Card
                key={notification.id}
                className={`glass-card transition-all hover:border-primary/50 ${
                  !notification.is_read ? "border-primary/30 bg-primary/5" : ""
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 shrink-0">{getNotificationIcon(notification.type)}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          {notification.actor_display_name && (
                            <Link
                              href={`/perfil/${notification.actor_username || notification.actor_address}`}
                              className="font-semibold text-foreground hover:text-primary transition-colors"
                            >
                              {notification.actor_display_name}
                            </Link>
                          )}
                          <p className="text-sm text-foreground mt-1">
                            {notification.message || "Nueva notificación"}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {new Date(notification.created_at).toLocaleString()}
                          </p>
                        </div>
                        {!notification.is_read && (
                          <Badge className="bg-primary text-primary-foreground border-0">Nuevo</Badge>
                        )}
                      </div>
                      {notification.action_url && (
                        <Link href={notification.action_url}>
                          <Button variant="ghost" size="sm" className="mt-2 text-primary">
                            Ver más →
                          </Button>
                        </Link>
                      )}
                    </div>
                    {!notification.is_read && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="shrink-0"
                        onClick={() => markAsRead(notification.id)}
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
