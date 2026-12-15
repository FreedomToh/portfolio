import { Avatar } from "@particle-academy/react-fancy/avatar"
import { useFullScreen } from "@particle-academy/react-fancy/full-screen"
import { Separator } from "@particle-academy/react-fancy/separator"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react"
import { ArrowRight } from "@/UI/svg/ArrowRight"
import { BentoCard } from "../../BentoCard"
import { ChatApiError, historyKey, readHistory, submitMessage, type HistoryEntry } from "./chatApi"
import styles from "./chatwithme.module.less"

const starters = [
    ["Discuss a project", "Hi Anton, I'd like to discuss a project."],
    ["Talk about a role", "Hi Anton, I'd like to talk about an open role."],
]

const REFETCH_INTERVAL = 2000;

function LiveChat() {
    const [draft, setDraft] = useState("")
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [sendError, setSendError] = useState("")
    const [rateLimitedUntil, setRateLimitedUntil] = useState(0)
    const requestId = useRef<string | undefined>(undefined)
    const field = useRef<HTMLInputElement>(null)
    const log = useRef<HTMLDivElement>(null)
    const [refetchInterval, setRefetchInterval] = useState<number>(REFETCH_INTERVAL)

    const queryClient = useQueryClient()
    const historyQuery = useQuery({
        queryKey: historyKey,
        queryFn: ({ signal }) => readHistory(queryClient.getQueryData<HistoryEntry[]>(historyKey), signal),
        refetchInterval: refetchInterval,
        refetchIntervalInBackground: false,
        retry: false,
    })
    useEffect(() => setRefetchInterval(historyQuery.isError ? 0 : REFETCH_INTERVAL), [historyQuery.isError])

    const messages = historyQuery.data
    const isNewChat = messages?.length === 0
    const lastId = messages?.at(-1)?.id

    const submission = useMutation({
        mutationFn: submitMessage,
        retry: false,
        networkMode: "always",
        onSuccess: async () => {
            requestId.current = undefined
            setDraft("")
            // The receipt isn't a history cursor: other messages might precede it.
            await queryClient.invalidateQueries({ queryKey: historyKey })
        },
        onError: async error => {
            if (!(error instanceof ChatApiError)) {
                setSendError("Could not confirm that your message was accepted. Check your connection and try again.")
                return
            }
            switch (error.status) {
                case 403:
                    setSendError(error.code === "captcha_required"
                        ? "Verification is required to send this message, but isn't available in this chat yet. Please try again later."
                        : "This message can't be sent right now.")
                    break
                case 404:
                case 409:
                case 428:
                    setSendError(error.code === "request_id_conflict"
                        ? "This send attempt conflicts with an earlier message. Edit your message before trying again."
                        : "The chat changed before your message could be sent. Check the conversation and try again.")
                    await queryClient.invalidateQueries({ queryKey: historyKey })
                    break
                case 422:
                    setSendError(error.validation || "Check your name, email, and message and try again.")
                    break
                case 429:
                    setRateLimitedUntil(Date.now() + error.retryAfter * 1000)
                    break
                case 503:
                    setSendError("Chat is temporarily unavailable. Try sending again in a moment.")
                    break
                default:
                    setSendError("Could not send your message. Please try again.")
            }
        },
    })

    const canSend = historyQuery.isSuccess && !submission.isPending && !rateLimitedUntil && Boolean(draft.trim())

    useEffect(() => {
        if (log.current) log.current.scrollTop = log.current.scrollHeight
    }, [lastId])

    useEffect(() => {
        if (!rateLimitedUntil) return
        const timer = window.setTimeout(() => setRateLimitedUntil(0), Math.max(0, rateLimitedUntil - Date.now()))
        return () => window.clearTimeout(timer)
    }, [rateLimitedUntil])

    function changeDraft(text: string) {
        if (text === draft) return
        requestId.current = undefined
        setDraft(text)
        setSendError("")
    }

    function send(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!canSend) return
        const visitorName = name.trim()
        if (isNewChat && !visitorName) {
            setSendError("Please enter your name.")
            return
        }

        setSendError("")
        requestId.current ??= crypto.randomUUID()
        const message = { text: draft.trim(), request_id: requestId.current }
        submission.mutate(isNewChat
            ? { kind: "start", body: { ...message, name: visitorName, email: email.trim() || undefined } }
            : { kind: "append", body: message })
    }

    return (
        <>
            <div className={styles.history} ref={log} role="log" aria-label="Conversation">
                {isNewChat && <div className={styles.welcome}>Hi! What would you like to discuss?</div>}
                {messages?.map(message => {
                    const owner = message.direction === "owner"
                    return (
                        <div key={message.id} className={`${styles.message} ${owner ? styles.owner : styles.visitor}`}>
                            <span className={styles.messageMeta}>{owner ? "Anton" : "You"}</span>
                            <p>{message.text}</p>
                            {message.status && <span className={styles.messageMeta}>
                                {message.status === "pending" ? "Pending" : "Delivered"}
                            </span>}
                        </div>
                    )
                })}
            </div>
            {historyQuery.isPending && <p className={styles.notice} role="status">Loading conversation…</p>}
            {historyQuery.isError &&
                <div className={styles.notice}>
                    <p role="status">{"Service under construction"}</p>
                    <button type="button" disabled={historyQuery.isFetching || submission.isPending}
                            onClick={() => void historyQuery.refetch()}>Retry</button>
                </div>
            }
            {isNewChat &&
                <div className={styles.starters}>
                    {starters.map(([label, text]) =>
                        <button key={label} type="button" disabled={submission.isPending} onClick={() => {
                            changeDraft(text)
                            field.current?.focus()
                        }}>
                            {label}
                        </button>
                    )}
                </div>
            }
            <form className={styles.composer} onSubmit={send}>
                {isNewChat &&
                    <div className={styles.contactFields}>
                        <label>
                            Name (required)
                            <input autoComplete="name" required maxLength={100} value={name} readOnly={submission.isPending}
                                   onChange={event => setName(event.target.value)} />
                        </label>
                        <label>
                            Email (optional)
                            <input type="email" autoComplete="email" value={email} readOnly={submission.isPending}
                                   onChange={event => setEmail(event.target.value)} />
                        </label>
                    </div>
                }
                <div className={styles.row}>
                    <input ref={field} aria-label="Message" placeholder="Write a message…" maxLength={3200}
                          value={draft} disabled={historyQuery.isError} readOnly={submission.isPending}
                          onChange={event => changeDraft(event.target.value)} />
                    <button className={styles.send} type="submit" disabled={!canSend} aria-label="Send message"><ArrowRight /></button>
                </div>
                {submission.isPending && <p className={styles.feedback} role="status">Sending message…</p>}
                {rateLimitedUntil > 0 &&
                    <p className={styles.feedback} role="alert">Too many messages. Please wait before trying again.</p>
                }
                {sendError && <p className={styles.feedback} role="alert">{sendError}</p>}
            </form>
        </>
    )
}

function ChatHeader({ heading, children }: { heading: string, children?: ReactNode }) {
    return (
        <header className={styles.header}>
            <Avatar className={styles.avatar} src={`${import.meta.env.BASE_URL}avatar.jpg`} alt="" />
            <div>
                <h3 id={heading}>Chat with Anton</h3>
                {import.meta.env.DEV && <p>Local development chat</p>}
            </div>
            {children}
        </header>
    )
}

function LiveChatSurface({ heading }: { heading: string }) {
    const { fullScreen, targetProps, toggleProps } = useFullScreen<HTMLDivElement>({
        mode: "native",
        labels: { enter: "Expand chat to full screen", exit: "Exit chat full screen" },
    })

    return (
        <div {...targetProps} className={styles.surface} role={fullScreen ? "dialog" : undefined}
             aria-modal={fullScreen || undefined} aria-labelledby={fullScreen ? heading : undefined}>
            <ChatHeader heading={heading}>
                <button {...toggleProps} className={styles.fullScreenToggle}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
                         stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d={fullScreen
                            ? "M3 9h6V3m12 6h-6V3M3 15h6v6m12-6h-6v6"
                            : "M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"} />
                    </svg>
                </button>
            </ChatHeader>
            <Separator className="bento-separator" />
            <LiveChat />
        </div>
    )
}

export const ChatWithMe = () => {
    const heading = useId()
    return (
        <section className={`chat-tile ${import.meta.env.DEV ? "chat-tile-live" : ""}`} aria-labelledby={heading}>
            <BentoCard className={`${styles.card} ${import.meta.env.DEV ? styles.live : ""}`}>
                {import.meta.env.DEV ? <LiveChatSurface heading={heading} /> : (
                    <>
                        <ChatHeader heading={heading} />
                        <Separator className="bento-separator" />
                        <p className={styles.notice}>Chat is unavailable on this site.</p>
                    </>
                )}
            </BentoCard>
        </section>
    )
}
