import { useEffect, useId, useRef, useState, type FormEvent } from "react"
import { ArrowRight } from "@/UI/svg/ArrowRight"
import { MicrophoneIco } from "@/UI/svg/MicrophoneIco"
import { PaperclipIco } from "@/UI/svg/PaperclipIco"
import styles from "./chatwithme.module.less"

interface Message {
    text: string
    attachment?: string
    time: Date
}

const starters = [
    ["Discuss a project", "Hi Anton, I'd like to discuss a project."],
    ["Talk about a role", "Hi Anton, I'd like to talk about an open role."],
]

export const ChatWithMe = () => {
    const [draft, setDraft] = useState("")
    const [attachment, setAttachment] = useState("")
    const [messages, setMessages] = useState<Message[]>([])
    const field = useRef<HTMLInputElement>(null)
    const picker = useRef<HTMLInputElement>(null)
    const history = useRef<HTMLDivElement>(null)
    const heading = useId()
    const canSend = Boolean(draft.trim() || attachment)

    useEffect(() => {
        if (history.current) history.current.scrollTop = history.current.scrollHeight
    }, [messages])

    const send = (event: FormEvent)=> {
        event.preventDefault()
        if (!canSend) return
        const message = { text: draft.trim(), attachment, time: new Date() }
        setMessages(previous => [...previous, message])
        setDraft("")
        setAttachment("")
        field.current?.focus()
    }

    return (
        <section className={styles.card} aria-labelledby={heading}>
            <header className={styles.header}>
                <img className={styles.avatar} src={`${import.meta.env.BASE_URL}avatar.jpg`} alt="" />
                <div>
                    <h3 id={heading}>Chat with Anton</h3>
                    <p>Local preview · Messages stay on this page</p>
                </div>
            </header>
            <div className={styles.history} ref={history} role="log" aria-label="Conversation">
                <div className={styles.welcome}>Hi! What would you like to discuss?</div>
                {messages.map((message, index) => (
                    <div key={index} className={styles.message}>
                        {message.text && <p>{message.text}</p>}
                        {message.attachment && <span className={styles.file}><PaperclipIco stroke="currentColor" />{message.attachment}</span>}
                        <time dateTime={message.time.toISOString()}>{message.time.toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"})}</time>
                    </div>
                ))}
            </div>
            {!messages.length &&
                <div className={styles.starters}>
                    {starters.map(([label, text]) =>
                        <button key={label} type="button" onClick={
                            () => {
                                setDraft(text)
                                field.current?.focus()
                            }
                        }>
                            {label}
                        </button>)
                    }
                </div>
            }
            <form onSubmit={send} className={styles.composer}>
                {attachment &&
                    <div className={styles.attachment}>
                        <span>{attachment}</span>
                        <button type="button" aria-label="Remove attachment"
                                onClick={() => setAttachment("")}>×</button>
                    </div>
                }
                <div className={styles.row}>
                    <button type="button" disabled aria-label="Voice messages unavailable in preview"
                            title="Voice messages unavailable in preview">
                        <MicrophoneIco stroke="currentColor" />
                    </button>
                    <input ref={field} aria-label="Message" placeholder="Write a message…" value={draft}
                           onChange={event => setDraft(event.target.value)} />
                    <input hidden type="file" ref={picker} onChange={event => {
                        const file = event.target.files?.[0]
                        if (file) setAttachment(file.name)
                        event.target.value = ""
                    }} />
                    <button type="button" aria-label="Attach a file" title="Attach a file" onClick={() => picker.current?.click()}><PaperclipIco stroke="currentColor" /></button>
                    <button className={styles.send} type="submit" disabled={!canSend} aria-label="Send message"><ArrowRight /></button>
                </div>
            </form>
        </section>
    )
}
