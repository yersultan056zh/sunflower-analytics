import React, { useState } from 'react'
import { useSelection } from '../../shared/SelectionProvider'
import { difference, format, metrics } from '../../shared/metrics'

export function Comparison() {
  const { rows, year, selected, setRegion } = useSelection()
  const [second, setSecond] = useState('')
  const others = rows.filter(row => row.region !== selected.region)
  const right = others.find(row => row.region === second) ?? others[0]
  if (!right) return <p>At least two regions are needed for comparison.</p>
  return <ComparisonView year={year} rows={rows} others={others} left={selected}
    right={right} onLeft={setRegion} onRight={setSecond} />
}

function ComparisonView({ year, rows, others, left, right, onLeft, onRight }) {
  return (
    <>
      <div className="eyebrow">Kazakhstan · {year}</div>
      <h1>Region comparison</h1>
      <p>Compare two regions for the same growing season.</p>
      <section className="panel compare">
        <div className="pickers">
          <label>Region A
            <select aria-label="Region A" value={left.region} onChange={e => onLeft(e.target.value)}>
              {rows.map(row => <option key={row.id}>{row.region}</option>)}
            </select>
          </label>
          <label>Region B
            <select aria-label="Region B" value={right.region} onChange={e => onRight(e.target.value)}>
              {others.map(row => <option key={row.id}>{row.region}</option>)}
            </select>
          </label>
        </div>
        <table>
          <thead><tr><th>Metric</th><th>{left.region}</th><th>{right.region}</th><th>A − B</th></tr></thead>
          <tbody>
            {metrics.map(m => (
              <tr key={m.key}>
                <th scope="row">{m.label}</th>
                <td>{format(left[m.key], m)}</td>
                <td>{format(right[m.key], m)}</td>
                <td>{difference(left, right, m)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>Positive values mean the measurement is higher in region A. NDVI is a unitless vegetation index.</p>
      </section>
    </>
  )
}
