import { useEffect, useState } from 'react'
import { getDailyNutrition, type NutritionTotal } from '../lib/api'

function MacroBar({ label, value, target, unit }: { label: string; value: number; target: number; unit: string }) {
  const pct = Math.min((value / target) * 100, 100)
  return (
    <div>
      <div className="flex items-baseline justify-between font-mono text-xs tabular text-smoke">
        <span className="font-body uppercase tracking-wide">{label}</span>
        <span>
          {value}
          {unit} <span className="text-smoke/60">/ {target}{unit}</span>
        </span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-hairline">
        <div className="h-full rounded-full bg-plate transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

export default function Nutrition() {
  const [totals, setTotals] = useState<NutritionTotal | null>(null)

  useEffect(() => {
    getDailyNutrition().then(setTotals)
  }, [])

  if (!totals) {
    return (
      <div className="mx-auto max-w-md px-4 pt-4 safe-top">
        <div className="py-12 text-center font-mono text-sm text-smoke">Loading…</div>
      </div>
    )
  }

  const t = totals.target

  return (
    <div className="mx-auto max-w-md px-4 pb-24 pt-4 safe-top">
      <header className="mb-5">
        <h1 className="font-display text-2xl uppercase tracking-wide text-chalk">Fuel</h1>
        <p className="mt-1 font-body text-sm text-smoke">Today's intake.</p>
      </header>

      <div className="rounded-lg border border-hairline bg-surface px-4 py-5">
        <div className="text-center">
          <div className="font-mono text-4xl tabular text-chalk">{totals.calories}</div>
          <div className="mt-1 font-body text-xs uppercase tracking-wide text-smoke">
            of {t?.calorie_target ?? '—'} kcal
          </div>
        </div>

        {t && (
          <div className="mt-6 space-y-4">
            <MacroBar label="Protein" value={totals.protein_g} target={t.protein_g} unit="g" />
            <MacroBar label="Carbs" value={totals.carbs_g} target={t.carbs_g} unit="g" />
            <MacroBar label="Fat" value={totals.fat_g} target={t.fat_g} unit="g" />
          </div>
        )}
      </div>
    </div>
  )
}
