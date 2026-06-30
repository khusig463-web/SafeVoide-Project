

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import WomensSafety from './pages/WomensSafety';
import Blind from './pages/Blind';
import Speech from './pages/Speech';
import About from './pages/About';
import Registration from './pages/Registration';

function App() {
  return (
    <Router>
      <div style={{ 
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        width: '100%',
        position: 'relative',
        backgroundColor: 'transparent'
      }}>
        <Navbar /> 
        
        <main style={{ 
          flex: '1 0 auto',
          width: '100%',
          maxWidth: '1200px', 
          margin: '0 auto', 
          padding: '40px 20px',
          boxSizing: 'border-box'
        }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/women-safety" element={<WomensSafety />} />
            <Route path="/blind-assistance" element={<Blind />} />
            <Route path="/speech-assistance" element={<Speech />} />
            <Route path="/about" element={<About />} />
            <Route path="/register" element={<Registration />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;