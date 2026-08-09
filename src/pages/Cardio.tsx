import { useEffect, useState } from 'react'
import { getCardioLogs, logCardio, type CardioEntry } from '../lib/api'

export default function Cardio() {
  const [entries, setEntries] = useState<CardioEntry[]>([])
  const [duration, setDuration] = useState('40')
  const [distance, setDistance] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    getCardioLogs().then(setEntries)
  }, [])

  const handleSave = async () => {
    const mins = parseFloat(duration)
    if (Number.isNaN(mins)) return
    const dist = distance ? parseFloat(distance) : undefined
    await logCardio(mins, dist)
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
    getCardioLogs().then(setEntries)
  }

  return (
    <div className="mx-auto max-w-md px-4 pb-24 pt-4 safe-top">
      <header className="mb-5">
        <h1 className="font-display text-2xl uppercase tracking-wide text-chalk">Cardio</h1>
        <p className="mt-1 font-body text-sm text-smoke">Log today's walk.</p>
      </header>

      <div className="rounded-lg border border-hairline bg-surface px-4 py-4">
        <div className="flex gap-3">
          <label className="flex-1">
            <span className="block font-body text-xs text-smoke">Duration (min)</span>
            <input
              type="number"
              inputMode="numeric"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="mt-1 w-full rounded-md border border-hairline bg-raised px-3 py-2 font-mono text-lg tabular text-chalk outline-none focus:border-plate"
            />
          </label>
          <label className="flex-1">
            <span className="block font-body text-xs text-smoke">Distance (mi, optional)</span>
            <input
              type="number"
              inputMode="decimal"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              placeholder="—"
              className="mt-1 w-full rounded-md border border-hairline bg-raised px-3 py-2 font-mono text-lg tabular text-chalk outline-none placeholder:text-smoke/50 focus:border-plate"
            />
          </label>
        </div>
        <button
          onClick={handleSave}
          className="mt-4 w-full rounded-md bg-plate py-2.5 font-display text-sm uppercase tracking-wide text-ink"
        >
          {saved ? 'Saved' : 'Log walk'}
        </button>
      </div>

      <div className="mt-6">
        <h2 className="font-display text-sm uppercase tracking-wide text-smoke">Recent</h2>
        <div className="mt-2 space-y-2">
          {entries.map((e) => (
            <div
              key={e.id}
              className="flex items-center justify-between rounded-lg border border-hairline bg-surface px-4 py-3"
            >
              <span className="font-body text-sm capitalize text-chalk">{e.activity}</span>
              <span className="font-mono text-sm tabular text-smoke">
                {e.duration_minutes} min{e.distance_miles ? ` · ${e.distance_miles} mi` : ''}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
