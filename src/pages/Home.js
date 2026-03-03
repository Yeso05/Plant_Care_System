import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const features = [
    { 
      id: 1, 
      icon: '🌱', 
      title: 'Detection Overview', 
      path: '/overview', 
      desc: 'View comprehensive statistics and analytics',
      color: '#4caf50'
    },
    { 
      id: 2, 
      icon: '🔬', 
      title: 'Disease Detection', 
      path: '/detection', 
      desc: 'AI-powered plant disease analysis',
      color: '#2196f3'
    },
    { 
      id: 3, 
      icon: '📋', 
      title: 'Detection History', 
      path: '/history', 
      desc: 'View all past plant scans and results',
      color: '#ff9800'
    },
    { 
      id: 4, 
      icon: '⏰', 
      title: 'Care Reminders', 
      path: '/reminders', 
      desc: 'Manage plant care schedules',
      color: '#9c27b0'
    }
  ];

  return (
    <div className="home-container">
      <div className="welcome-section">
        <h2><span className="gradient-text">Nurture Your Plants</span> with AI Intelligence</h2>
        <p>Advanced disease detection and smart care management at your fingertips</p>
      </div>
      <div className="feature-grid">
        {features.map(feature => (
          <div 
            key={feature.id} 
            className="feature-card" 
            onClick={() => navigate(feature.path)}
            style={{ '--card-color': feature.color }}
          >
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
            <div className="card-arrow">→</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
