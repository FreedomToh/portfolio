import { useState, useEffect } from 'react'
import cn from 'classnames'
import styles from './header.module.less'

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#skills', label: 'Skills' },
    { href: '#contact', label: 'Contacts' },
  ]

  return (
    <header className={cn(styles.header, {[styles.scrolled]: isScrolled})}>
      <div className={styles.headerContainer}>
        <a href="#" className={styles.logo}>
          <span className={styles.logoText}>AR</span>
        </a>
        <nav id="site-navigation" className={cn(styles.nav, {[styles.open]: isMobileMenuOpen})}>
          <ul className={styles.navList}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className={cn(styles.mobileMenuBtn, {[styles.open]: isMobileMenuOpen})}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          type="button"
          aria-label="Toggle menu"
          aria-controls="site-navigation"
          aria-expanded={isMobileMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}
