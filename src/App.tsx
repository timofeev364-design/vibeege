import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { GameProvider } from './context/GameContext'
import AppLayout from './layouts/AppLayout'
import DashboardPage from './pages/DashboardPage'
import TrainerPage from './pages/TrainerPage'
import LibraryPage from './pages/LibraryPage'
import SettingsPage from './pages/SettingsPage'

export default function App() {
  return (
    <BrowserRouter>
      <GameProvider>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="train" element={<TrainerPage />} />
            <Route path="library" element={<LibraryPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="*" element={<DashboardPage />} />

          </Route>
        </Routes>
      </GameProvider>
    </BrowserRouter>
  )
}
