import React, { useState, useCallback } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import BackgroundGrid from './components/BackgroundGrid'
import CursorGlow from './components/CursorGlow'
import { ToastContainer } from './components/NotificationToast'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import PatientDashboard from './pages/PatientDashboard'
import DoctorDashboard from './pages/DoctorDashboard'
import './index.css'

// Toast state context (purely visual, no logic)
const AppContent = () => {
  const location = useLocation()
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  return (
    <>
      {/* Page transition wrapper */}
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          className="relative z-10 pt-20 px-4 md:px-8 max-w-7xl mx-auto"
        >
          <Routes location={location}>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard/patient" element={<PatientDashboard />} />
            <Route path="/dashboard/doctor" element={<DoctorDashboard />} />
          </Routes>
        </motion.main>
      </AnimatePresence>

      {/* Toast notification layer */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </>
  )
}

function App() {
  return (
    <Router>
      <div className="min-h-screen relative overflow-hidden" style={{ color: '#e2e8f0' }}>

        {/* Layer 0: Animated Background */}
        <BackgroundGrid />

        {/* Layer 1: Cursor Glow */}
        <CursorGlow />

        {/* Layer 2: Medical Cyber Grid Overlay */}
        <div className="cyber-grid" />

        {/* Layer 3: Ambient corner orbs */}
        <div className="fixed pointer-events-none z-[0]">
          <div
            className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full opacity-70"
            style={{
              background: 'radial-gradient(circle, rgba(233, 213, 255, 0.1) 0%, transparent 70%)',
              filter: 'blur(80px)',
              animation: 'orb1Move 25s ease-in-out infinite',
            }}
          />
          <div
            className="absolute bottom-0 right-0 w-[700px] h-[700px] rounded-full opacity-60"
            style={{
              background: 'radial-gradient(circle, rgba(250, 218, 221, 0.08) 0%, transparent 70%)',
              filter: 'blur(100px)',
              animation: 'orb2Move 30s ease-in-out infinite',
            }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-40"
            style={{
              background: 'radial-gradient(circle, rgba(221, 214, 254, 0.06) 0%, transparent 70%)',
              filter: 'blur(60px)',
              animation: 'floatPP 18s ease-in-out 3s infinite',
            }}
          />
        </div>

        {/* Layer 4: Navbar */}
        <Navbar />

        {/* Layer 5: Page content with route transitions */}
        <AppContent />
      </div>
    </Router>
  )
}

export default App
