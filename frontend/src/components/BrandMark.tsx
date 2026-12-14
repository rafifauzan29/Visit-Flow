import { Route } from 'lucide-react'

export default function BrandMark() {
  return (
    <div className="vf-brand">
      <span className="vf-brand-icon" aria-hidden="true">
        <Route size={22} strokeWidth={1.9} />
      </span>
      <span>Visit Flow</span>
    </div>
  )
}
