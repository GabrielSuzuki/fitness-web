import { useEffect, useState } from 'react'
import DayTabs, { type SplitDay } from '../components/DayTabs'
import ExerciseRow from '../components/ExerciseRow'
import { getDayExercises, createWorkoutLog, logSet, isDemoMode, type DayExercise } from '../lib/api'

// Rotates the suggested day based on day-of-week so opening the app on
// leg day actually shows legs first, without needing a backend call.
function suggestedDay(): SplitDay {
  const rotation: SplitDay[] = ['legs', 'pull', 'push']
  return rotation[new Date().getDay() % 3]
}

export default function Today() {
  const [day, setDay] = useState<SplitDay>(suggestedDay())
  const [exercises, setExercises] = useState<DayExercise[]>([])
  const [loading, setLoading] = useState(true)
  // The active workout_log session ID for this day — created fresh each
  // time you switch days, then reused for every set you log against it.
  const [logId, setLogId] = useState<number | null>(null)

  useEffect(() => {
    setLoading(true)
    setLogId(null)
    Promise.all([getDayExercises(day), createWorkoutLog(day)]).then(([data, newLogId]) => {
      setExercises(data)
      setLogId(newLogId)
      setLoading(false)
    })
  }, [day])

  const handleLogSet = (exerciseId: number) => (setNumber: number, reps: number, weightLb: number) => {
    if (logId == null) return // session still being created — logging is a no-op until then
    logSet(logId, exerciseId, setNumber, reps, weightLb)
  }

  return (
    <div className="mx-auto max-w-md px-4 pb-24 pt-4 safe-top">
      <header className="mb-5 flex items-baseline justify-between">
        <h1 className="font-display text-2xl uppercase tracking-wide text-chalk">Today</h1>
        {isDemoMode && (
          <span className="rounded-full border border-hairline px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-smoke">
            Demo data
          </span>
        )}
      </header>

      <DayTabs active={day} onChange={setDay} />

      <div className="mt-5 space-y-2.5">
        {loading ? (
          <div className="py-12 text-center font-mono text-sm text-smoke">Loading…</div>
        ) : (
          exercises.map((ex) => (
            <ExerciseRow key={ex.id} exercise={ex} onLogSet={handleLogSet(ex.id)} />
          ))
        )}
      </div>

      <div className="mt-6 rounded-lg border border-hairline bg-surface px-4 py-3.5">
        <div className="font-display text-sm uppercase tracking-wide text-smoke">After every session</div>
        <div className="mt-1 font-body text-sm text-chalk">Abs, then a 40 min walk.</div>
      </div>
    </div>
  )
}
