import React from 'react'
import { Sprout, Thermometer, CloudRain, ArrowRight } from 'lucide-react'
import { useSelection } from '../../shared/SelectionProvider'
import { metrics, averages } from '../../shared/metrics'
import { Details } from '../../shared/Details'
import YieldChart from './YieldChart'

const icons = [Sprout, Thermometer, CloudRain]

export function Overview() {
  const { rows, year, selected, setRegion } = useSelection()
  const ranked = [...rows].sort((a, b) => b.yield - a.yield)
  return <OverviewView rows={ranked} year={year} means={averages(rows)}
    selected={selected} onSelect={setRegion} />
}

function OverviewView({ rows, year, means, selected, onSelect }) {
  return (
    <>
      <div className="hero">
        <div className="eyebrow">Research workspace</div>
        <h1>Yield overview</h1>
        <p>Sunflower seed yield across {rows.length} regions of Kazakhstan in {year}.</p>
      </div>
      <div className="metrics">
        {metrics.slice(0, 3).map((m, i) => {
          const Icon = icons[i]
          return (
            <div className="metric" key={m.key}>
              <span className="icon"><Icon size={24} /></span>
              <div>
                <span>Average {i === 0 ? 'yield' : m.label.toLowerCase()}</span>
                <strong>{means[m.key].toFixed(m.digits)} <small>{m.unit}</small></strong>
              </div>
            </div>
          )
        })}
      </div>
      <div className="columns">
        <section className="panel">
          <div className="between">
            <h2>Yield by region</h2>
            <a href="#regions">All regions <ArrowRight size={15} /></a>
          </div>
          <p>Seed yield (t/ha) · Select a bar for details</p>
          <YieldChart rows={rows} selected={selected} onSelect={onSelect} />
        </section>
        <Details row={selected} />
      </div>
    </>
  )
}
