import type { components } from "./chatApi.generated"

type Schemas = components["schemas"]
export type HistoryEntry = Schemas["HistoryEntry"]
type Message = Schemas["Message"]
type Start = Schemas["Start"]
type Receipt = Schemas["Receipt"]

export type Submission =
    | { kind: "start"; body: Start }
    | { kind: "append"; body: Message }

export const historyKey = ["contact-chat", "history"] as const
const pageSize = 100

function resolveApiEndpoint() {
    if (import.meta.env.DEV) return ""

    const endpoint = import.meta.env.VITE_CHAT_API_ENDPOINT?.trim()
    if (!endpoint) return undefined

    try {
        const url = new URL(endpoint)
        // The client appends its own /api paths, so the endpoint must be an origin.
        if (["http:", "https:"].includes(url.protocol) && url.href === `${url.origin}/`) {
            return url.origin
        }
    } catch {
        return undefined
    }
}

const apiEndpoint = resolveApiEndpoint()
export const isChatAvailable = apiEndpoint !== undefined

function fetchChat(path: string, options: RequestInit) {
    if (apiEndpoint === undefined) throw new Error("Chat is not configured for this site")
    return fetch(`${apiEndpoint}${path}`, { ...options, credentials: "include" })
}

export class ChatApiError extends Error {
    constructor(
        readonly status: number,
        readonly code: string | undefined,
        readonly validation: string | undefined,
        readonly retryAfter: number,
    ) {
        super(`Chat API returned HTTP ${status}`)
    }

    static async from(response: Response) {
        const body: { detail?: unknown } | null = await response.json().catch(() => null)
        const detail = body?.detail
        const validation = Array.isArray(detail)
            ? (detail as Schemas["ValidationError"][]).map(issue => {
                const field = issue.loc.at(-1)
                const labels = { name: "Name", email: "Email", text: "Message" }
                const label = field === "name" || field === "email" || field === "text"
                    ? labels[field] : "Form"
                return `${label}: ${issue.msg}`
            }).join("; ")
            : undefined
        const retryAfter = Number(response.headers.get("Retry-After") ?? NaN)
        return new ChatApiError(
            response.status,
            typeof detail === "string" ? detail : undefined,
            validation,
            Number.isFinite(retryAfter) && retryAfter >= 0 ? retryAfter : 60,
        )
    }
}

async function readPage(after: number, signal: AbortSignal): Promise<HistoryEntry[]> {
    const response = await fetchChat(`/api/messages?after=${after}`, { signal })
    if (!response.ok) throw await ChatApiError.from(response)
    return response.json()
}

export async function readHistory(previous: HistoryEntry[] | undefined, signal: AbortSignal) {
    const cached = previous ?? []
    const pendingIndex = cached.findIndex(entry => entry.status === "pending")
    const anchorIndex = pendingIndex === -1 ? cached.length - 1 : pendingIndex
    const anchor = cached[anchorIndex]
    // Overlap the oldest pending row (or the tail) to refresh status and detect a reset.
    // Only a fresh tab's first GET can race another fresh tab to establish its cookie.
    let page = anchor
        ? await readPage(anchor.id - 1, signal)
        : !previous && navigator.locks
            ? await navigator.locks.request("contact-chat-session", { signal }, () => readPage(0, signal))
            : await readPage(0, signal)

    let history: HistoryEntry[] = []
    if (anchor) {
        if (page[0]?.id === anchor.id) history = cached.slice(0, anchorIndex)
        else page = await readPage(0, signal)
    }
    while (true) {
        history.push(...page)
        if (page.length < pageSize) return history
        page = await readPage(page[page.length - 1].id, signal)
    }
}

export async function submitMessage({ kind, body }: Submission): Promise<Receipt> {
    const response = await fetchChat(kind === "start" ? "/api/chats" : "/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    })
    if (response.status !== 202) throw await ChatApiError.from(response)
    return response.json()
}
