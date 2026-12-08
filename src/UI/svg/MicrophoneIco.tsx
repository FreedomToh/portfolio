export const MicrophoneIco = ({stroke = "currentColor"}: {stroke: string}) => {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Voice message">
            <rect x="9" y="2" width="6" height="12" rx="3" />
            <path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v4M9 22h6" />
        </svg>
    )
}
