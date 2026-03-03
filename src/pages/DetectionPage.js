import React from 'react';
import DiseaseDetection from '../components/DiseaseDetection';

function DetectionPage({ onDetectionComplete }) {
  return (
    <div className="page-container">
      <DiseaseDetection onDetectionComplete={onDetectionComplete} />
    </div>
  );
}

export default DetectionPage;
