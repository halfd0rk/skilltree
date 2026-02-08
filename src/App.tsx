import './App.css'
import '@/components/ui/warcraftcn/styles/warcraft.css'
import SkillTree from './components/SkillTree'
import CustomCursor from './components/CustomCursor'
import { CustomNamesProvider } from './contexts/CustomNamesContext'
import { Credits } from './components/Credits'

function App() {
  return (
    <CustomNamesProvider>
      <div className="app-container">
        <CustomCursor />
        <SkillTree />
        <Credits />
      </div>
    </CustomNamesProvider>
  )
}

export default App
