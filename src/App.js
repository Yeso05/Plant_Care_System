import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import OverviewPage from './pages/OverviewPage';
import DetectionPage from './pages/DetectionPage';
import HistoryPage from './pages/HistoryPage';
import RemindersPage from './pages/RemindersPage';

function App() {
  const [detectionHistory, setDetectionHistory] = useState([]);
  const [reminders, setReminders] = useState([
    { id: 1, title: 'Water Plant', date: '2024-01-18', time: '09:00' },
    { id: 2, title: 'Fertilize', date: '2024-01-25', time: '10:00' }
  ]);

  const handleDetectionComplete = (result) => {
    const newEntry = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      plant: result.plant,
      disease: result.disease,
      confidence: result.confidence
    };
    setDetectionHistory([newEntry, ...detectionHistory]);
  };

  const addReminder = (reminder) => {
    setReminders([{ id: Date.now(), ...reminder }, ...reminders]);
  };

  const deleteReminder = (id) => {
    setReminders(reminders.filter(r => r.id !== id));
  };

  return (
    <Router>
      <div className="app">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/overview" element={<OverviewPage detectionHistory={detectionHistory} />} />
          <Route path="/detection" element={<DetectionPage onDetectionComplete={handleDetectionComplete} />} />
          <Route path="/history" element={<HistoryPage detectionHistory={detectionHistory} />} />
          <Route path="/reminders" element={<RemindersPage reminders={reminders} addReminder={addReminder} deleteReminder={deleteReminder} />} />
        </Routes>
      </div>
    </Router>
  );
}

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="header">
      <h1 onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>🌿 Virtual Plant Care System</h1>
      {!isHome && (
        <button className="btn btn-primary back-btn" onClick={() => navigate('/')}>← Back to Home</button>
      )}
    </header>
  );
}

export default App;
