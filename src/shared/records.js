// The static JSON endpoint can be replaced with a REST endpoint here.
export async function fetchRecords() {
  const response = await fetch('/api/records.json')
  if (!response.ok) throw new Error('Could not load the records.')
  const rows = await response.json()
  if (!Array.isArray(rows) || !rows.every(isRecord) ||
      new Set(rows.map(row => row.id)).size !== rows.length) {
    throw new Error('The records have an invalid format.')
  }
  return rows
}

function isRecord(row) {
  return row && typeof row.id === 'string' && row.id &&
    typeof row.region === 'string' && row.region && Number.isInteger(row.year) &&
    Number.isFinite(row.yield) && row.yield >= 0 &&
    Number.isFinite(row.ndvi) && Math.abs(row.ndvi) <= 1 &&
    Number.isFinite(row.temperature) && Number.isFinite(row.rain) && row.rain >= 0
}

export function seasons(rows) {
  return [...new Set(rows.map(row => row.year))].sort((a, b) => b - a)
}
