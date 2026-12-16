import React from 'react'
import { ArrowRight, MapPin } from 'lucide-react'
import { format, metrics } from './metrics'

export function Details({ row }) {
  return (
    <aside className="panel details" aria-live="polite">
      <div className="eyebrow"><MapPin size={15} /> Region details</div>
      <h2>{row.region}</h2>
      <dl>
        {metrics.map(m => (
          <div key={m.key}><dt>{m.label}</dt><dd>{format(row[m.key], m)}</dd></div>
        ))}
      </dl>
      <a className="button" href="#comparison">Compare regions <ArrowRight size={17} /></a>
    </aside>
  )
}
