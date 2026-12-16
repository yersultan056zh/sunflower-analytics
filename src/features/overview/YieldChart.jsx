import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LabelList } from 'recharts'

export default function YieldChart({ rows, selected, onSelect }) {
  function regionBar({ x, y, width, height, payload }) {
    const active = payload.region === selected.region
    return (
      <rect x={x} y={y} width={Math.max(width, 3)} height={height} rx={5}
        fill={active ? '#efb835' : '#397453'} role="button" tabIndex={0}
        aria-pressed={active} aria-label={payload.region + ', ' + payload.yield + ' t/ha'}
        onClick={() => onSelect(payload.region)}
        onKeyDown={event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            onSelect(payload.region)
          }
        }} />
    )
  }
  return (
    <ResponsiveContainer width="100%" height={246}>
      <BarChart layout="vertical" data={rows} margin={{ right: 35 }} accessibilityLayer={false}>
        <CartesianGrid horizontal={false} stroke="#e1e5d9" strokeDasharray="4 4" />
        <XAxis type="number" domain={[0, max => Math.ceil(max * 2) / 2]} tickCount={6}
          tickLine={false} axisLine={false} tickMargin={9} />
        <YAxis type="category" dataKey="region" tickLine={false} axisLine={false} width={115} tickMargin={12} />
        <Bar dataKey="yield" barSize={24} shape={regionBar} isAnimationActive={false}>
          <LabelList position="right" offset={9} formatter={n => n.toFixed(2)} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
