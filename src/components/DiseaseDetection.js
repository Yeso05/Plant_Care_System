import React, { useState } from 'react';
import { analyzePlantDisease } from '../services/aiService';

function DiseaseDetection({ onDetectionComplete }) {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const analyzeImage = async () => {
    if (!image) return;
    
    setLoading(true);
    setTimeout(() => {
      const analysis = analyzePlantDisease(image);
      setResult(analysis);
      onDetectionComplete(analysis);
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="card" style={{ gridColumn: 'span 2' }}>
      <h2>🔬 AI Plant Disease Detection</h2>
      
      <div className="upload-area" onClick={() => document.getElementById('fileInput').click()}>
        <input
          id="fileInput"
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
        />
        <p style={{ fontSize: '3rem', marginBottom: '10px' }}>📷</p>
        <p>Click to upload plant leaf image</p>
        <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '5px' }}>
          Supports JPG, PNG formats
        </p>
      </div>

      {preview && (
        <>
          <img src={preview} alt="Preview" className="preview-image" />
          <button className="btn btn-primary" onClick={analyzeImage} disabled={loading}>
            {loading ? 'Analyzing...' : 'Analyze Image'}
          </button>
        </>
      )}

      {loading && <div className="loading">🔄 AI is analyzing your plant image...</div>}

      {result && (
        <div className="detection-result">
          <h3>
            {result.disease === 'Healthy' ? '✅' : '⚠️'} Analysis Result
            <span className="confidence">{result.confidence}% Confidence</span>
          </h3>
          
          <div className="result-section">
            <h4>Plant Type:</h4>
            <p>{result.plant}</p>
          </div>

          <div className="result-section">
            <h4>Diagnosis:</h4>
            <p style={{ fontWeight: '600', color: result.disease === 'Healthy' ? '#28a745' : '#dc3545' }}>
              {result.disease}
            </p>
          </div>

          {result.symptoms.length > 0 && (
            <div className="result-section">
              <h4>Symptoms Detected:</h4>
              <ul>
                {result.symptoms.map((symptom, i) => (
                  <li key={i}>{symptom}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="result-section">
            <h4>Treatment Recommendations:</h4>
            <ul>
              {result.treatment.map((treat, i) => (
                <li key={i}>{treat}</li>
              ))}
            </ul>
          </div>

          <div className="result-section">
            <h4>Prevention Tips:</h4>
            <ul>
              {result.prevention.map((prev, i) => (
                <li key={i}>{prev}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default DiseaseDetection;
