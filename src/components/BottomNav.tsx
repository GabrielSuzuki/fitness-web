interface BottomNavProps {
  active: 'today' | 'cardio' | 'nutrition'
  onChange: (tab: 'today' | 'cardio' | 'nutrition') => void
}

const TABS: { key: BottomNavProps['active']; label: string }[] = [
  { key: 'today', label: 'Log' },
  { key: 'cardio', label: 'Cardio' },
  { key: 'nutrition', label: 'Fuel' },
]

export default function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t border-hairline bg-ink/95 backdrop-blur safe-bottom">
      <div className="mx-auto flex max-w-md">
        {TABS.map((tab) => {
          const isActive = tab.key === active
          return (
            <button
              key={tab.key}
              onClick={() => onChange(tab.key)}
              className="flex-1 py-3 text-center transition-colors"
            >
              <span
                className={`font-display text-sm uppercase tracking-widest ${
                  isActive ? 'text-plate' : 'text-smoke'
                }`}
              >
                {tab.label}
              </span>
              <div
                className={`mx-auto mt-1.5 h-0.5 w-8 rounded-full transition-colors ${
                  isActive ? 'bg-plate' : 'bg-transparent'
                }`}
              />
            </button>
          )
        })}
      </div>
    </nav>
  )
}
