import { EmailIcon } from '@/UI/svg/EmailIcon'
import { LinkedInIco } from '@/UI/svg/LinkedInIco'
import { TelegramIco } from '@/UI/svg/TelegramIco'

export const sectionLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contacts' },
]

const email = 'rodin.anton.fullstack@gmail.com'

export const contactLinks = [
  { icon: EmailIcon, label: 'Email', value: email, href: `mailto:${email}`, external: false },
  { icon: TelegramIco, label: 'Telegram', value: '@AntonRodin1', href: 'https://t.me/AntonRodin1', external: true },
  { icon: LinkedInIco, label: 'LinkedIn', value: 'Anton Rodin', href: 'https://www.linkedin.com/in/anton-rodin-46451725b/', external: true },
]
