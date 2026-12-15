import { Badge } from '@particle-academy/react-fancy/badge'

export function Tags({ names }: { names: string[] }) {
  return (
    <ul className="tag-list">
      {names.map(name => (
        <li key={name}><Badge className="bento-badge">{name}</Badge></li>
      ))}
    </ul>
  )
}
