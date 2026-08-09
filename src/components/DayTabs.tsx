export type SplitDay = 'legs' | 'pull' | 'push'

interface DayTabsProps {
  active: SplitDay
  onChange: (day: SplitDay) => void
}

const DAYS: SplitDay[] = ['legs', 'pull', 'push']

export default function DayTabs({ active, onChange }: DayTabsProps) {
  return (
    <div className="flex gap-2">
      {DAYS.map((day) => {
        const isActive = day === active
        return (
          <button
            key={day}
            onClick={() => onChange(day)}
            className={`flex-1 rounded-lg border py-2.5 font-display text-base uppercase tracking-wider transition-colors ${
              isActive
                ? 'border-plate bg-plate/10 text-plate'
                : 'border-hairline bg-surface text-smoke'
            }`}
          >
            {day}
          </button>
        )
      })}
    </div>
  )
}
