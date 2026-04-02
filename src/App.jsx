import './App.css'
import { FinanceProvider } from './context/FinanceContext.jsx'
import DashboardPage from './pages/DashboardPage'

function App() {
  return (
    <FinanceProvider>
      <DashboardPage />
    </FinanceProvider>
  )
}

export default App
