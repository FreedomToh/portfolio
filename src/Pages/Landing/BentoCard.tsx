import { Card } from '@particle-academy/react-fancy/card'
import type { ComponentProps } from 'react'

type Props = Pick<ComponentProps<typeof Card>, 'children' | 'className'>

export function BentoCard({ className, children }: Props) {
  return (
    <Card padding="none" className={className ? `bento-card ${className}` : 'bento-card'}>
      {children}
    </Card>
  )
}
