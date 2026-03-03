import React from 'react';
import PlantOverview from '../components/PlantOverview';

function OverviewPage({ detectionHistory }) {
  return (
    <div className="page-container">
      <PlantOverview detectionHistory={detectionHistory} />
    </div>
  );
}

export default OverviewPage;
