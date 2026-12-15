import { LinkArrowIco } from '@/UI/svg/LinkArrowIco'
import { BentoCard } from '../BentoCard'
import { contactLinks } from '../links'
import { ChatWithMe } from './ChatWithMe/ChatWithMe'

export const Contacts = () => {
  return (
    <section id="contact" className="bento-grid contacts-grid" aria-labelledby="contact-title" tabIndex={-1}>
      <BentoCard className="contact-info">
        <div className="section-heading">
          <p className="eyebrow">Get in Touch</p>
          <h2 id="contact-title">Let's Work Together</h2>
        </div>
        <p>
          I'm currently available for freelance work and full-time positions.
          If you have a project that needs development or you're looking
          for a dedicated full-stack engineer, let's connect!
        </p>
        <ul className="contact-links">
          {contactLinks.map(({ icon: Icon, label, value, href, external }) => (
            <li key={label}>
              <a href={href} className="contact-link"
                 target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
                <span className="tile-icon" aria-hidden="true"><Icon /></span>
                <span className="contact-value"><strong>{label}</strong>{value}</span>
                <span aria-hidden="true"><LinkArrowIco styles="contact-arrow" /></span>
              </a>
            </li>
          ))}
        </ul>
      </BentoCard>
      <ChatWithMe />
    </section>
  )
}
