import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AIChatWidget from './components/AIChatWidget';

import LandingPage from './pages/LandingPage';
import TrainSearchResults from './pages/TrainSearchResults';
import PassengersPage from './pages/PassengersPage';
import ReadinessPage from './pages/ReadinessPage';
import TatkalDashboard from './pages/TatkalDashboard';
import BookingSimulationPage from './pages/BookingSimulationPage';
import TicketPage from './pages/TicketPage';
import BookingsHistoryPage from './pages/BookingsHistoryPage';

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [comfortMode, setComfortMode] = useState(() => localStorage.getItem('railsathi-comfort') === 'true');

  const toggleComfortMode = () => {
    setComfortMode((current) => {
      localStorage.setItem('railsathi-comfort', String(!current));
      return !current;
    });
  };

  return (
    <BookingProvider>
      <Router>
        <div className={`min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-blue-500 selection:text-white ${comfortMode ? 'comfort-mode' : ''}`}>
          
          {/* Top Navbar */}
          <Navbar onOpenChat={() => setChatOpen(true)} comfortMode={comfortMode} onToggleComfort={toggleComfortMode} />

          {/* AI Travel Assistant Side Widget */}
          <AIChatWidget
            isOpen={chatOpen}
            onClose={() => setChatOpen(false)}
          />

          {/* Main Content Body */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/trains" element={<TrainSearchResults />} />
              <Route path="/passengers" element={<PassengersPage />} />
              <Route path="/readiness" element={<ReadinessPage />} />
              <Route path="/tatkal-dashboard" element={<TatkalDashboard />} />
              <Route path="/booking-simulation" element={<BookingSimulationPage />} />
              <Route path="/ticket/:pnr" element={<TicketPage />} />
              <Route path="/history" element={<BookingsHistoryPage />} />
            </Routes>
          </main>

          {/* Footer */}
          <Footer />

        </div>
      </Router>
    </BookingProvider>
  );
}
