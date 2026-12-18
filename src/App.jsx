
import { Routes, Route, Navigate } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'
import Overview from './pages/Overview'
import ProtectedRoute from './components/common/ProtectedRoute'
import DashboardLayout from './components/layout/DashboardLayout'
import CrowdEntries from './pages/CrowdEntries'

function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />


      <Route path="/login" element={<Login />} />


      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/overview" element={<Overview />} />
          <Route path="/crowd-entries" element={<CrowdEntries />} />
        </Route>
      </Route>


      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
