import React, { createContext, useContext, useState } from 'react'
import { useRecords } from './RecordsProvider'
import { seasons } from './records'

const SelectionContext = createContext(null)
export const useSelection = () => useContext(SelectionContext)

export function SelectionProvider({ children }) {
  const records = useRecords()
  const years = seasons(records)
  const [year, setYear] = useState(years[0])
  const [region, setRegion] = useState(records[0].region)
  const rows = records.filter(row => row.year === year)
  const selected = rows.find(row => row.region === region) ?? rows[0]

  return (
    <SelectionContext.Provider value={{ years, year, setYear, rows, selected, setRegion }}>
      {children}
    </SelectionContext.Provider>
  )
}
