import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import StudentDashboard from './pages/StudentDashboard'
import MyResults from './pages/MyResults'
import Rankings from './pages/Rankings'
import Profile from './pages/Profile'
import TestDetails from './pages/TestDetails'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/tests" element={<StudentDashboard />} />
        <Route path="/dashboard/results" element={<MyResults />} />
        <Route path="/dashboard/results/all" element={<MyResults />} />
        <Route path="/dashboard/rankings" element={<Rankings />} />
        <Route path="/dashboard/profile" element={<Profile />} />
        <Route path="/tests/:id" element={<TestDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
