import { useState } from 'react'
import BottomNav from './components/BottomNav'
import Today from './pages/Today'
import Cardio from './pages/Cardio'
import Nutrition from './pages/Nutrition'

type Tab = 'today' | 'cardio' | 'nutrition'

export default function App() {
  const [tab, setTab] = useState<Tab>('today')

  return (
    <div className="min-h-screen bg-ink">
      {tab === 'today' && <Today />}
      {tab === 'cardio' && <Cardio />}
      {tab === 'nutrition' && <Nutrition />}
      <BottomNav active={tab} onChange={setTab} />
    </div>
  )
}
