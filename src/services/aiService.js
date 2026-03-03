const diseaseDatabase = [
  {
    plant: 'Tomato',
    disease: 'Late Blight',
    confidence: 92,
    symptoms: ['Dark brown spots on leaves', 'White fungal growth on leaf undersides', 'Rapid leaf decay'],
    treatment: ['Remove infected leaves immediately', 'Apply copper-based fungicide', 'Improve air circulation', 'Avoid overhead watering'],
    prevention: ['Plant resistant varieties', 'Space plants properly', 'Water at soil level', 'Remove plant debris']
  },
  {
    plant: 'Rose',
    disease: 'Black Spot',
    confidence: 88,
    symptoms: ['Circular black spots with yellow halos', 'Premature leaf drop', 'Weakened plant growth'],
    treatment: ['Prune infected leaves', 'Apply neem oil or fungicide', 'Ensure good drainage', 'Increase sunlight exposure'],
    prevention: ['Choose disease-resistant varieties', 'Water early in the day', 'Mulch to prevent soil splash', 'Maintain proper spacing']
  },
  {
    plant: 'Monstera',
    disease: 'Root Rot',
    confidence: 85,
    symptoms: ['Yellowing leaves', 'Mushy brown roots', 'Wilting despite moist soil'],
    treatment: ['Remove plant and trim rotted roots', 'Repot in fresh well-draining soil', 'Reduce watering frequency', 'Ensure pot has drainage holes'],
    prevention: ['Use well-draining potting mix', 'Water only when top soil is dry', 'Ensure adequate drainage', 'Avoid overwatering']
  },
  {
    plant: 'Healthy Plant',
    disease: 'Healthy',
    confidence: 95,
    symptoms: [],
    treatment: ['Continue current care routine', 'Monitor regularly for changes', 'Maintain consistent watering schedule'],
    prevention: ['Keep leaves clean and dust-free', 'Provide adequate light', 'Fertilize during growing season', 'Inspect regularly for pests']
  }
];

export function analyzePlantDisease(imageFile) {
  const randomIndex = Math.floor(Math.random() * diseaseDatabase.length);
  const result = diseaseDatabase[randomIndex];
  const confidence = result.confidence + Math.floor(Math.random() * 5) - 2;
  
  return {
    ...result,
    confidence: Math.min(Math.max(confidence, 75), 99)
  };
}
