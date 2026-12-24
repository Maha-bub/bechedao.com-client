"use client"

import { useEffect, useState } from "react"
import { Bell } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toast } from "@/components/ui/toast"
import { getNotifications, markNotificationRead } from "@/lib/api/api"
import type { AppNotification } from "@/lib/types"

function timeAgo(value: string) {
  const minutes = Math.floor((Date.now() - new Date(value).getTime()) / 60000)
  if (minutes < 1) return "just now"
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return days < 7 ? `${days}d ago` : new Date(value).toLocaleDateString()
}

/**
 * Dashboard top-bar bell. Loads the signed-in user's notifications once,
 * shows the unread count, and marks an item read when it is opened.
 */
export function NotificationBell() {
  const [items, setItems] = useState<AppNotification[] | null>(null)
  const [error, setError] = useState("")
  const [busyId, setBusyId] = useState("")

  async function load() {
    setItems(null)
    setError("")
    const result = await getNotifications()
    if (result.success) setItems(result.data ?? [])
    else {
      setItems([])
      setError(result.message)
    }
  }

  // Fetch once when the dashboard shell mounts; the await keeps setState
  // out of the synchronous effect body (react-hooks/set-state-in-effect).
  useEffect(() => {
    let alive = true
    void getNotifications().then((result) => {
      if (!alive) return
      if (result.success) setItems(result.data ?? [])
      else {
        setItems([])
        setError(result.message)
      }
    })
    return () => {
      alive = false
    }
  }, [])

  async function markRead(item: AppNotification) {
    if (item.read) return
    setBusyId(item._id)
    const result = await markNotificationRead(item._id)
    setBusyId("")
    if (result.success) {
      setItems(
        (current) =>
          current?.map((row) =>
            row._id === item._id ? { ...row, read: true } : row,
          ) ?? current,
      )
    } else {
      toast.add({
        type: "error",
        title: "Could not mark as read",
        description: result.message,
      })
    }
  }

  const unread = items?.filter((item) => !item.read).length ?? 0

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={
          unread > 0
            ? `Notifications, ${unread} unread`
            : "Notifications"
        }
        className="relative rounded-lg border p-2 text-muted-foreground outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <Bell className="size-4" aria-hidden="true" />
        {unread > 0 && (
          <span className="absolute -top-1.5 -right-1.5 grid min-w-4 place-items-center rounded-full bg-orange-500 px-1 text-[10px] leading-4 font-bold text-white">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 p-0">
        <DropdownMenuLabel className="flex items-center justify-between px-3 py-2">
          <span>Notifications</span>
          {unread > 0 && (
            <span className="rounded-full bg-orange-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-orange-600">
              {unread} new
            </span>
          )}
        </DropdownMenuLabel>
        <div className="border-t">
          {items === null ? (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">
              Loading notifications…
            </p>
          ) : error ? (
            <div className="space-y-2 px-3 py-6 text-center">
              <p className="text-sm text-muted-foreground">{error}</p>
              <button
                type="button"
                onClick={() => void load()}
                className="rounded-lg border px-3 py-1.5 text-xs font-semibold"
              >
                Try again
              </button>
            </div>
          ) : items.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">
              You&apos;re all caught up.
            </p>
          ) : (
            <ul className="max-h-80 overflow-y-auto p-1">
              {items.map((item) => (
                <li key={item._id}>
                  <DropdownMenuItem
                    disabled={busyId === item._id}
                    onClick={() => void markRead(item)}
                    className="items-start"
                  >
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5 py-1">
                      <span className="flex items-center gap-1.5">
                        {!item.read && (
                          <span
                            aria-label="Unread"
                            className="size-1.5 shrink-0 rounded-full bg-orange-500"
                          />
                        )}
                        <span
                          className={
                            item.read
                              ? "truncate text-sm font-normal"
                              : "truncate text-sm font-semibold"
                          }
                        >
                          {item.title}
                        </span>
                      </span>
                      <span className="line-clamp-2 text-xs text-muted-foreground">
                        {item.message}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {timeAgo(item.createdAt)}
                      </span>
                    </span>
                  </DropdownMenuItem>
                </li>
              ))}
            </ul>
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
