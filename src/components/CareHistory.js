import React from 'react';

function CareHistory({ detectionHistory }) {
  return (
    <div className="card">
      <h2>📋 Detection History</h2>
      
      {detectionHistory.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#666', padding: '20px' }}>
          No detection history yet. Upload a plant image to get started!
        </p>
      ) : (
        <table className="history-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Plant</th>
              <th>Disease</th>
              <th>Confidence</th>
            </tr>
          </thead>
          <tbody>
            {detectionHistory.map((entry) => (
              <tr key={entry.id}>
                <td>{entry.date}</td>
                <td>{entry.plant}</td>
                <td>
                  <span className={`type-badge ${entry.disease === 'Healthy' ? 'type-fertilizing' : 'type-pruning'}`}>
                    {entry.disease}
                  </span>
                </td>
                <td>{entry.confidence}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default CareHistory;
