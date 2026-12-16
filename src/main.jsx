import React, { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { CalendarDays, ChevronDown } from 'lucide-react'
import { RecordsProvider } from './shared/RecordsProvider'
import { SelectionProvider, useSelection } from './shared/SelectionProvider'
import { Overview } from './features/overview/Overview'
import { Regions } from './features/regions/Regions'
import { Comparison } from './features/comparison/Comparison'
import './style.css'

const pages = { overview: Overview, regions: Regions, comparison: Comparison }

function currentPage() {
  const hash = location.hash.slice(1)
  return Object.hasOwn(pages, hash) ? hash : 'overview'
}

function SeasonPicker() {
  const { years, year, setYear } = useSelection()
  return (
    <label className="season">
      <CalendarDays size={17} />
      <select aria-label="Season" value={year} onChange={e => setYear(Number(e.target.value))}>
        {years.map(y => <option key={y}>{y}</option>)}
      </select>
      <ChevronDown size={16} />
    </label>
  )
}

function App() {
  const [page, setPage] = useState(currentPage)
  useEffect(() => {
    function navigate() {
      setPage(currentPage())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])
  const Page = pages[page]
  return (
    <>
      <header>
        <div className="bar">
          <a className="brand" href="#overview"><img src="/sunflower.svg" alt="" />Sunflower</a>
          <nav aria-label="Main">
            {Object.keys(pages).map(name => (
              <a key={name} href={'#' + name} aria-current={page === name ? 'page' : undefined}>{name}</a>
            ))}
          </nav>
          <SeasonPicker />
        </div>
      </header>
      <main><Page /></main>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <RecordsProvider>
    <SelectionProvider><App /></SelectionProvider>
  </RecordsProvider>
)
