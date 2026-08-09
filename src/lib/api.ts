// Points at your FastAPI backend. Set VITE_API_BASE_URL in a .env file
// (e.g. VITE_API_BASE_URL=http://localhost:8000) once it's deployed.
// Until then, every call below falls back to DEMO data so the UI is
// fully browsable on its own.
const BASE_URL = import.meta.env.VITE_API_BASE_URL as string | undefined
const DEMO_USER_ID = 1

export interface DayExercise {
  id: number
  name: string
  target_sets: number
  target_reps_min: number
  target_reps_max: number
  last_weight_lb?: number
  last_reps?: number
}

export interface CardioEntry {
  id: number
  date: string
  activity: string
  duration_minutes: number
  distance_miles?: number
}

export interface NutritionTotal {
  calories: number
  protein_g: number
  carbs_g: number
  fat_g: number
  target?: {
    calorie_target: number
    protein_g: number
    carbs_g: number
    fat_g: number
  }
}

async function tryFetch<T>(path: string, opts?: RequestInit): Promise<T | null> {
  if (!BASE_URL) return null
  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...opts,
    })
    if (!res.ok) return null
    return (await res.json()) as T
  } catch {
    return null // backend unreachable — caller falls back to demo data
  }
}

// ---------------- DEMO DATA ----------------
// Mirrors the seed_data.sql routine so the app looks real before the
// backend is wired up.

const DEMO_DAYS: Record<'legs' | 'pull' | 'push', DayExercise[]> = {
  legs: [
    { id: 1, name: 'Squat', target_sets: 3, target_reps_min: 5, target_reps_max: 5, last_weight_lb: 285, last_reps: 5 },
    { id: 2, name: 'Leg Curl', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 175, last_reps: 12 },
    { id: 3, name: 'Leg Press', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 365, last_reps: 12 },
    { id: 4, name: 'Calf Raise', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 365, last_reps: 12 },
    { id: 5, name: 'Romanian Deadlift', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 65, last_reps: 12 },
    { id: 6, name: 'Leg Extension', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 155, last_reps: 12 },
    { id: 7, name: 'Angled Leg Press', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 360, last_reps: 12 },
    { id: 8, name: 'Outer Thigh', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 80, last_reps: 12 },
    { id: 9, name: 'Inner Thigh', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 70, last_reps: 12 },
  ],
  pull: [
    { id: 10, name: 'T-bar Row', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 162.5, last_reps: 12 },
    { id: 11, name: 'Deadlift', target_sets: 3, target_reps_min: 5, target_reps_max: 5, last_weight_lb: 250, last_reps: 5 },
    { id: 12, name: 'Assisted Pull Up', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 30, last_reps: 12 },
    { id: 13, name: 'Rear Delt', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 135, last_reps: 12 },
    { id: 14, name: 'Seated Row', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 177.5, last_reps: 12 },
    { id: 15, name: 'Mid Row', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 170, last_reps: 12 },
    { id: 16, name: 'Hammer Curl', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 50, last_reps: 12 },
    { id: 17, name: 'Lat Pulldown', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 175, last_reps: 12 },
  ],
  push: [
    { id: 18, name: 'Bench Press', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 185, last_reps: 12 },
    { id: 19, name: 'Incline Bench', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 155, last_reps: 12 },
    { id: 20, name: 'Shoulder Press Machine', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 162.5, last_reps: 12 },
    { id: 21, name: 'Overhead Press Bar', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 105, last_reps: 12 },
    { id: 22, name: 'Dumbbell Flys', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 30, last_reps: 12 },
    { id: 23, name: 'Skull Crusher', target_sets: 3, target_reps_min: 12, target_reps_max: 12, last_weight_lb: 40, last_reps: 12 },
  ],
}

const DEMO_CARDIO: CardioEntry[] = [
  { id: 1, date: new Date().toISOString().slice(0, 10), activity: 'walking', duration_minutes: 40 },
]

const DEMO_NUTRITION: NutritionTotal = {
  calories: 1840,
  protein_g: 165,
  carbs_g: 180,
  fat_g: 55,
  target: { calorie_target: 2600, protein_g: 190, carbs_g: 280, fat_g: 75 },
}

// ---------------- PUBLIC API ----------------

export async function getDayExercises(day: 'legs' | 'pull' | 'push'): Promise<DayExercise[]> {
  const remote = await tryFetch<DayExercise[]>(`/days/${day}/exercises`)
  return remote ?? DEMO_DAYS[day]
}

// Fallback mapping, used only when the backend is unreachable (demo mode) —
// mirrors seed_data.sql's Legs=1, Pull=2, Push=3.
const DEMO_DAY_ID_FALLBACK: Record<'legs' | 'pull' | 'push', number> = {
  legs: 1,
  pull: 2,
  push: 3,
}

interface ActivePlanDay {
  id: number
  label: string
}

interface ActivePlanResponse {
  id: number
  days: ActivePlanDay[]
}

// Cached so switching days repeatedly doesn't refetch the plan every time.
// Cleared automatically if the fetch fails, so a later retry (e.g. backend
// comes online mid-session) isn't stuck on a null result.
let activePlanDaysCache: Promise<ActivePlanDay[] | null> | null = null

function fetchActivePlanDays(): Promise<ActivePlanDay[] | null> {
  if (!activePlanDaysCache) {
    activePlanDaysCache = tryFetch<ActivePlanResponse>(`/users/${DEMO_USER_ID}/plans/active`).then((plan) => {
      if (!plan) {
        activePlanDaysCache = null // let the next call retry rather than caching a miss
        return null
      }
      return plan.days
    })
  }
  return activePlanDaysCache
}

/**
 * Resolves a UI day key ('legs' | 'pull' | 'push') to the real workout_day_id
 * from the user's active plan, matching by label (case-insensitive, so
 * "Legs" / "Leg Day" / "legs" all match the "legs" tab). Falls back to the
 * seed_data.sql IDs only when the backend is unreachable.
 */
async function resolveDayId(day: 'legs' | 'pull' | 'push'): Promise<number> {
  const days = await fetchActivePlanDays()
  if (days) {
    const match = days.find((d) => d.label.toLowerCase().includes(day))
    if (match) return match.id
  }
  return DEMO_DAY_ID_FALLBACK[day]
}

let demoLogIdCounter = 1000

interface WorkoutLogResponse {
  id: number
}

/**
 * Starts a workout session for the given day and returns its ID. Call this
 * once when the user opens a day, then log every set against that same ID —
 * this is what POST /logs/workout/{id}/sets expects.
 */
export async function createWorkoutLog(day: 'legs' | 'pull' | 'push'): Promise<number> {
  const today = new Date().toISOString().slice(0, 10)
  const workoutDayId = await resolveDayId(day)
  const remote = await tryFetch<WorkoutLogResponse>(`/users/${DEMO_USER_ID}/logs/workout`, {
    method: 'POST',
    body: JSON.stringify({ workout_day_id: workoutDayId, date: today }),
  })
  if (remote) return remote.id
  // Demo fallback — a session ID that's stable for this browser tab only.
  return demoLogIdCounter++
}

export async function logSet(
  workoutLogId: number,
  exerciseId: number,
  setNumber: number,
  reps: number,
  weightLb: number
) {
  const remote = await tryFetch(`/logs/workout/${workoutLogId}/sets`, {
    method: 'POST',
    body: JSON.stringify({ exercise_id: exerciseId, set_number: setNumber, reps_completed: reps, weight_used_lb: weightLb }),
  })
  return remote ?? { ok: true, demo: true }
}

export async function getCardioLogs(): Promise<CardioEntry[]> {
  const remote = await tryFetch<CardioEntry[]>(`/users/${DEMO_USER_ID}/logs/cardio`)
  return remote ?? DEMO_CARDIO
}

export async function logCardio(durationMinutes: number, distanceMiles?: number) {
  const remote = await tryFetch(`/users/${DEMO_USER_ID}/logs/cardio`, {
    method: 'POST',
    body: JSON.stringify({
      date: new Date().toISOString().slice(0, 10),
      activity: 'walking',
      duration_minutes: durationMinutes,
      distance_miles: distanceMiles,
    }),
  })
  return remote ?? { ok: true, demo: true }
}

export async function getDailyNutrition(): Promise<NutritionTotal> {
  const today = new Date().toISOString().slice(0, 10)
  const remote = await tryFetch<NutritionTotal>(`/users/${DEMO_USER_ID}/logs/meal/daily-total?date=${today}`)
  return remote ?? DEMO_NUTRITION
}

export const isDemoMode = !BASE_URL
