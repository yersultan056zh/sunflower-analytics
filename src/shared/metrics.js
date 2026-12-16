export const metrics = [
  { key: 'yield', label: 'Seed yield', unit: 't/ha', digits: 2 },
  { key: 'temperature', label: 'Temperature', unit: '°C', digits: 1 },
  { key: 'rain', label: 'Rainfall', unit: 'mm', digits: 0 },
  { key: 'ndvi', label: 'Peak NDVI', unit: '', digits: 2 },
]

export function format(value, metric) {
  return (value.toFixed(metric.digits) + ' ' + metric.unit).trim()
}

export function averages(rows) {
  const result = {}
  for (const { key } of metrics) {
    result[key] = rows.reduce((sum, row) => sum + row[key], 0) / rows.length
  }
  return result
}

export function difference(a, b, metric) {
  const delta = a[metric.key] - b[metric.key]
  return (delta > 0 ? '+' : '') + format(delta, metric)
}
