import { NavLink } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function Breadcrumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <NavLink to="/">Home</NavLink>
      {items.map((item) => (
        <span key={item.label}>
          <ChevronRight aria-hidden="true" />
          {item.to ? <NavLink to={item.to}>{item.label}</NavLink> : <span aria-current="page">{item.label}</span>}
        </span>
      ))}
    </nav>
  )
}
