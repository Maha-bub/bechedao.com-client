"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { MessageCircle, SendHorizonal, X } from "lucide-react"
import { toast } from "@/components/ui/toast"
import { askAssistant } from "@/lib/api/api"
import type { AssistantListing, ChatMessage } from "@/lib/types"

type ViewMessage = ChatMessage & {
  listings?: AssistantListing[]
}

const GREETING: ViewMessage = {
  role: "assistant",
  content:
    "Hi! I'm the Bechedaw assistant. Tell me what you're looking for — for example \"a used camera under ৳5000 in Dhaka\" — or ask me how buying and selling works.",
}

/**
 * Floating AI assistant widget (site-wide, mounted in the root layout).
 * The server always answers 200 with { reply, listings }; cards come from
 * the structured listings array, never from text the model writes.
 */
export function AssistantWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [busy, setBusy] = useState(false)
  const [messages, setMessages] = useState<ViewMessage[]>([GREETING])
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const node = scrollRef.current
    if (node) node.scrollTop = node.scrollHeight
  }, [messages, busy])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  async function send(event: React.FormEvent) {
    event.preventDefault()
    const message = input.trim()
    if (!message || busy) return
    setInput("")
    setBusy(true)

    const history: ChatMessage[] = messages
      .filter((item) => item !== GREETING)
      .map(({ role, content }) => ({ role, content }))

    const next: ViewMessage[] = [...messages, { role: "user", content: message }]
    setMessages(next)

    const result = await askAssistant({ message, history })
    setBusy(false)

    if (!result.success || !result.data) {
      toast.add({
        type: "error",
        title: "Assistant unavailable",
        description: result.message,
      })
      // Put the question back so the visitor can simply retry.
      setInput(message)
      setMessages((current) => current.slice(0, -1))
      return
    }

    // Narrowed into a local so the updater below does not re-read a
    // value TypeScript cannot guarantee inside the callback.
    const reply = result.data
    setMessages((current) => [
      ...current,
      {
        role: "assistant",
        content: reply.reply,
        listings: reply.listings,
      },
    ])
  }

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Close assistant" : "Open assistant chat"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="fixed right-4 bottom-4 z-50 grid size-13 place-items-center rounded-full bg-orange-600 text-white shadow-lg outline-none hover:bg-orange-700 focus-visible:ring-3 focus-visible:ring-orange-500/50"
      >
        {open ? (
          <X className="size-5" aria-hidden="true" />
        ) : (
          <MessageCircle className="size-5" aria-hidden="true" />
        )}
      </button>

      {open && (
        <aside
          aria-label="Bechedaw assistant"
          className="fixed right-4 bottom-20 z-50 flex h-[min(32rem,calc(100dvh-6rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border bg-card shadow-2xl"
        >
          <header className="border-b bg-muted/40 px-4 py-3">
            <p className="text-sm font-semibold">Bechedaw assistant</p>
            <p className="text-xs text-muted-foreground">
              Ask about products, buying or selling.
            </p>
          </header>

          <div
            ref={scrollRef}
            className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
          >
            {messages.map((item, index) => (
              <div key={index} className="space-y-2">
                <div
                  className={
                    item.role === "user"
                      ? "ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-3.5 py-2 text-sm text-primary-foreground"
                      : "max-w-[90%] rounded-2xl rounded-bl-sm bg-muted px-3.5 py-2 text-sm"
                  }
                >
                  <p className="whitespace-pre-wrap">{item.content}</p>
                </div>
                {item.listings && item.listings.length > 0 && (
                  <ul className="space-y-2 pl-1">
                    {item.listings.map((listing) => (
                      <li key={listing.id}>
                        <Link
                          href={`/listings/${listing.id}`}
                          onClick={() => setOpen(false)}
                          className="block rounded-xl border bg-background p-3 outline-none hover:border-orange-500 focus-visible:ring-3 focus-visible:ring-ring/50"
                        >
                          <p className="truncate text-sm font-semibold">
                            {listing.title}
                          </p>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            ৳{listing.price.toLocaleString()} ·{" "}
                            {listing.condition} · {listing.location}
                          </p>
                          <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                            {listing.description}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            {busy && (
              <p
                role="status"
                className="w-fit rounded-2xl rounded-bl-sm bg-muted px-3.5 py-2 text-sm text-muted-foreground"
              >
                Thinking…
              </p>
            )}
          </div>

          <form onSubmit={send} className="flex gap-2 border-t p-3">
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={500}
              placeholder="Ask about a product…"
              aria-label="Message the assistant"
              className="min-w-0 flex-1 rounded-xl border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send message"
              className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground outline-none disabled:opacity-50 focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <SendHorizonal className="size-4" aria-hidden="true" />
            </button>
          </form>
        </aside>
      )}
    </>
  )
}
