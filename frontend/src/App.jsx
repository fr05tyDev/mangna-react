import './App.css'

import { BrowserRouter, Routes, Route } from 'react-router-dom'

import MainLayout from './Layouts/MainLayout'
import Home from './pages/HomePage'
import Calendar from './pages/CalendarPage'
import Notifications from './pages/NotificationsPage'
import Contact from './pages/ContactPage'

function App() {
  return (
    <>
      <BrowserRouter>
        {/* Routes */}
        <Routes>
          <Route path="/" element={ <MainLayout/> }>
            <Route index element={ <Home/> } />
            <Route path="/calendar" element={ <Calendar/> } />
            <Route path="/notifications" element={ <Notifications/> } />
            <Route path="/contact" element={ <Contact/> } />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App