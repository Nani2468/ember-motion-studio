import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AnalyticsDashboard from './pages/AnalyticsDashboard';
import SwarmIntelligenceVisualization from './pages/SwarmIntelligenceVisualization';

function App() {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/analytics" element={<AnalyticsDashboard />} />
        <Route path="/swarm" element={<SwarmIntelligenceVisualization />} />
      </Routes>
  );
}

export default App;
