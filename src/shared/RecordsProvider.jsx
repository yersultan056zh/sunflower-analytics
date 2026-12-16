import React, { createContext, useContext, useEffect, useState } from 'react'
import { fetchRecords } from './records'

const RecordsContext = createContext(null)
export const useRecords = () => useContext(RecordsContext)

export function RecordsProvider({ children }) {
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState({ status: 'loading' })

  useEffect(() => {
    fetchRecords()
      .then(rows => setState({ status: 'success', rows }))
      .catch(() => setState({ status: 'error' }))
  }, [attempt])

  function retry() {
    setState({ status: 'loading' })
    setAttempt(n => n + 1)
  }

  if (state.status === 'loading') return <p role="status">Loading records…</p>
  if (state.status === 'error') return (
    <div role="alert">
      <h1>Records unavailable</h1>
      <p>Check the data source and try again.</p>
      <button onClick={retry}>Try again</button>
    </div>
  )
  if (!state.rows.length) return <p role="status">No records available.</p>
  return <RecordsContext.Provider value={state.rows}>{children}</RecordsContext.Provider>
}
