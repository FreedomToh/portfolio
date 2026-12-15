import { Separator } from '@particle-academy/react-fancy/separator'
import { contactLinks, sectionLinks } from '../links'

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="page-shell site-footer">
      <Separator className="bento-separator" />
      <div className="footer-content">
        <div className="footer-brand">
          <a href="#top" className="wordmark" aria-label="Anton Rodin — back to top">AR</a>
          <p>Building digital solutions with passion and precision.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          {sectionLinks.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="footer-social">
          {contactLinks.map(({ icon: Icon, label, href, external }) => (
            <a key={label} href={href} aria-label={label}
               target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
              <span aria-hidden="true"><Icon /></span>
            </a>
          ))}
        </div>
      </div>
      <p className="footer-copyright">&copy; {currentYear} Anton Rodin. All rights reserved.</p>
    </footer>
  )
}
