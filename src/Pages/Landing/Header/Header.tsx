import { useRef, useState } from 'react'
import { sectionLinks } from '../links'

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  return (
    <header
      className="site-header"
      onKeyDown={event => {
        if (!isOpen || !toggle.current?.getClientRects().length) return

        if (event.key === 'Escape') {
          event.preventDefault()
          setIsOpen(false)
          toggle.current.focus({ preventScroll: true })
        } else if (event.key === 'Tab') {
          const controls = event.currentTarget.querySelectorAll<HTMLElement>('a[href], button')
          const first = controls[0]
          const last = controls[controls.length - 1]

          if (event.shiftKey && event.target === first) {
            event.preventDefault()
            last?.focus()
          } else if (!event.shiftKey && event.target === last) {
            event.preventDefault()
            first?.focus({ preventScroll: true })
          }
        }
      }}
      onBlur={event => {
        if (isOpen && !event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
      }}
    >
      <div className="page-shell header-inner">
        <a href="#top" className="wordmark" aria-label="Anton Rodin — back to top" onClick={() => setIsOpen(false)}>
          AR
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          onClick={() => setIsOpen(open => !open)}
          type="button"
          aria-controls="site-navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? 'Close menu' : 'Menu'} <span aria-hidden="true">{isOpen ? '×' : '☰'}</span>
        </button>
        <nav id="site-navigation" className="site-nav" aria-label="Main" data-open={isOpen}>
          <ul>
            {sectionLinks.map(link => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setIsOpen(false)}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
