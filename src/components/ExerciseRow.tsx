import { useState } from 'react'
import type { DayExercise } from '../lib/api'

interface ExerciseRowProps {
  exercise: DayExercise
  onLogSet: (setNumber: number, reps: number, weightLb: number) => void
}

export default function ExerciseRow({ exercise, onLogSet }: ExerciseRowProps) {
  const [expanded, setExpanded] = useState(false)
  const [completedSets, setCompletedSets] = useState(0)
  const [weight, setWeight] = useState(exercise.last_weight_lb?.toString() ?? '')
  const [reps, setReps] = useState(exercise.last_reps?.toString() ?? exercise.target_reps_min.toString())

  const handleLog = () => {
    const w = parseFloat(weight)
    const r = parseInt(reps, 10)
    if (Number.isNaN(w) || Number.isNaN(r)) return
    onLogSet(completedSets + 1, r, w)
    setCompletedSets((c) => Math.min(c + 1, exercise.target_sets))
  }

  const repLabel =
    exercise.target_reps_min === exercise.target_reps_max
      ? `${exercise.target_reps_min}`
      : `${exercise.target_reps_min}–${exercise.target_reps_max}`

  return (
    <div className="rounded-lg border border-hairline bg-surface">
      <button
        onClick={() => setExpanded((e) => !e)}
        className="flex w-full items-center justify-between px-4 py-3.5 text-left"
      >
        <div>
          <div className="font-body text-[15px] font-medium text-chalk">{exercise.name}</div>
          <div className="mt-0.5 font-mono text-xs tabular text-smoke">
            {exercise.target_sets} × {repLabel}
            {exercise.last_weight_lb != null && (
              <span className="ml-2 text-smoke/70">last {exercise.last_weight_lb} lb</span>
            )}
          </div>
        </div>

        {/* Chalk-tally fill: one segment per set, fills as you log */}
        <div className="flex items-center gap-3">
          <div className="flex gap-1">
            {Array.from({ length: exercise.target_sets }).map((_, i) => (
              <div
                key={i}
                className={`h-5 w-1.5 rounded-sm transition-colors ${
                  i < completedSets ? 'bg-plate' : 'bg-hairline'
                }`}
              />
            ))}
          </div>
          <span className="text-smoke">{expanded ? '−' : '+'}</span>
        </div>
      </button>

      {expanded && (
        <div className="border-t border-hairline px-4 py-3.5">
          <div className="flex items-end gap-3">
            <label className="flex-1">
              <span className="block font-body text-xs text-smoke">Weight (lb)</span>
              <input
                type="number"
                inputMode="decimal"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="mt-1 w-full rounded-md border border-hairline bg-raised px-3 py-2 font-mono text-lg tabular text-chalk outline-none focus:border-plate"
              />
            </label>
            <label className="w-20">
              <span className="block font-body text-xs text-smoke">Reps</span>
              <input
                type="number"
                inputMode="numeric"
                value={reps}
                onChange={(e) => setReps(e.target.value)}
                className="mt-1 w-full rounded-md border border-hairline bg-raised px-3 py-2 font-mono text-lg tabular text-chalk outline-none focus:border-plate"
              />
            </label>
            <button
              onClick={handleLog}
              disabled={completedSets >= exercise.target_sets}
              className="rounded-md bg-plate px-4 py-2.5 font-display text-sm uppercase tracking-wide text-ink disabled:opacity-40"
            >
              Log set
            </button>
          </div>
          <div className="mt-2 font-mono text-xs tabular text-smoke">
            Set {Math.min(completedSets + 1, exercise.target_sets)} of {exercise.target_sets}
          </div>
        </div>
      )}
    </div>
  )
}
