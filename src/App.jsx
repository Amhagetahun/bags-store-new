
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Routes, Route, useNavigate } from 'react-router-dom';
import S3GraphPage from './S3GraphPage';
import './App.css';

function Hero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="hero"
    >
  <h1 className="hero-title">NGC2 Data Flow for Edge Intelligence</h1>
      <p className="hero-subtitle">
        This demo showcases a modern data flow pipeline: data is dropped in AWS S3, consumed by Mulesoft API, processed by Conductor OS, and applied at the edge (drones, unmanned vehicles, and more) using Lattice/Andrule.
      </p>
      <FlowDiagram />
      <motion.a
        href="#explore"
        className="cta-btn"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        Learn More
      </motion.a>
    </motion.div>
  );
}
// Visual flow diagram component
import { useState } from 'react';

function FlowDiagram() {
  const navigate = useNavigate();
  // URLs for each step
  const links = {
    mulesoft: 'https://anypoint.mulesoft.com/login/',
    conductor: 'https://www.conductor.one/',
    edge: 'https://lattice.com/'
  };

  // Helper to open link in new tab
  const openLink = url => window.open(url, '_blank', 'noopener,noreferrer');

  return (
    <div className="flow-diagram">
      <svg width="100%" height="140" viewBox="0 0 800 140">
        {/* AWS S3 */}
        <g style={{ cursor: 'pointer' }} onClick={() => navigate('/s3-graph')}>
          <rect x="20" y="30" width="120" height="60" rx="15" fill="#f7b32b" />
          <text x="80" y="65" textAnchor="middle" fontSize="18" fill="#222">AWS S3</text>
          <text x="80" y="120" textAnchor="middle" fontSize="16" fill="#b3b3ff">Drop Data</text>
        </g>
        {/* Arrow to Mulesoft */}
        <polygon points="140,60 170,60 160,50" fill="#fff" />
        {/* Mulesoft API */}
        <g style={{ cursor: 'pointer' }} onClick={() => openLink(links.mulesoft)}>
          <rect x="170" y="30" width="140" height="60" rx="15" fill="#3ab795" />
          <text x="240" y="65" textAnchor="middle" fontSize="18" fill="#fff">Mulesoft API</text>
          <text x="240" y="120" textAnchor="middle" fontSize="16" fill="#b3b3ff">API Consumes</text>
        </g>
        {/* Arrow to Conductor OS */}
        <polygon points="310,60 340,60 330,50" fill="#fff" />
        {/* Conductor OS */}
        <g style={{ cursor: 'pointer' }} onClick={() => openLink(links.conductor)}>
          <rect x="340" y="30" width="160" height="60" rx="15" fill="#6a5af9" />
          <text x="420" y="65" textAnchor="middle" fontSize="18" fill="#fff">Conductor OS</text>
          <text x="420" y="120" textAnchor="middle" fontSize="16" fill="#b3b3ff">Process</text>
        </g>
        {/* Arrow to Edge */}
        <polygon points="500,60 530,60 520,50" fill="#fff" />
        {/* Lattice/Andrule Edge */}
        <g style={{ cursor: 'pointer' }} onClick={() => openLink(links.edge)}>
          <rect x="530" y="30" width="220" height="60" rx="15" fill="#f857a6" />
          <text x="640" y="55" textAnchor="middle" fontSize="18" fill="#fff">Lattice / Andrule</text>
          <text x="640" y="80" textAnchor="middle" fontSize="14" fill="#fff">Edge: Drones, Unmanned Vehicles</text>
          <text x="640" y="120" textAnchor="middle" fontSize="16" fill="#b3b3ff">Apply at Edge</text>
        </g>
      </svg>
    </div>
  );
}

function Background3D() {
  return (
    <Canvas className="canvas-bg">
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </Canvas>
  );
}

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="immersive-container">
            <Background3D />
            <Hero />
          </div>
        }
      />
      <Route path="/s3-graph" element={<S3GraphPage />} />
    </Routes>
  );
}

export default App;
