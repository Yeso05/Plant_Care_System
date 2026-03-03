import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

function PlantOverview({ detectionHistory }) {
  const totalScans = detectionHistory.length;
  const healthyCount = detectionHistory.filter(d => d.disease === 'Healthy').length;
  const diseasedCount = totalScans - healthyCount;
  
  const chartData = [
    { name: 'Healthy', value: healthyCount },
    { name: 'Diseased', value: diseasedCount }
  ];
  
  const COLORS = ['#4caf50', '#ff6f00'];

  return (
    <div className="card">
      <h2>🌱 Detection Overview</h2>
      <div className="plant-info">
        <div className="info-row">
          <span className="info-label">Total Scans:</span>
          <span>{totalScans}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Healthy Plants:</span>
          <span className="health-good">{healthyCount}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Diseased Plants:</span>
          <span className="health-poor">{diseasedCount}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Success Rate:</span>
          <span>{totalScans > 0 ? Math.round((healthyCount / totalScans) * 100) : 0}%</span>
        </div>
      </div>

      {totalScans > 0 && (
        <div className="chart-container">
          <h3 style={{ marginBottom: '10px', color: '#2e7d32', textAlign: 'center' }}>Health Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={chartData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default PlantOverview;
