import React from 'react';
import CareHistory from '../components/CareHistory';

function HistoryPage({ detectionHistory }) {
  return (
    <div className="page-container">
      <CareHistory detectionHistory={detectionHistory} />
    </div>
  );
}

export default HistoryPage;
