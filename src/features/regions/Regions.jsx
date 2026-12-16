import React, { useState } from 'react'
import { Search, ChevronRight } from 'lucide-react'
import { useSelection } from '../../shared/SelectionProvider'
import { Details } from '../../shared/Details'

export function Regions() {
  const { rows, selected, setRegion, year } = useSelection()
  const [query, setQuery] = useState('')
  const matches = rows.filter(row => row.region.toLowerCase().includes(query.trim().toLowerCase()))
  return <RegionsView matches={matches} year={year} selected={selected} onSelect={setRegion}
    query={query} onSearch={setQuery} />
}

function RegionsView({ matches, year, selected, onSelect, query, onSearch }) {
  return (
    <>
      <div className="eyebrow">Kazakhstan · {year}</div>
      <h1>Regions</h1>
      <p>Choose a region to inspect its growing conditions and seed yield.</p>
      <div className="columns">
        <section className="panel">
          <label className="search">
            <Search size={19} />
            <input type="search" aria-label="Search regions" placeholder="Search regions"
              value={query} onChange={e => onSearch(e.target.value)} />
          </label>
          {!matches.length && <p role="status">No matching regions. Try another name.</p>}
          {matches.map(row => (
            <button className="region" key={row.id} aria-pressed={selected.id === row.id}
              onClick={() => onSelect(row.region)}>
              {row.region}<span>{row.yield.toFixed(2)} t/ha</span><ChevronRight size={16} />
            </button>
          ))}
        </section>
        <Details row={selected} />
      </div>
    </>
  )
}
