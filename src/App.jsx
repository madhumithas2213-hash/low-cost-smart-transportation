import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SplashCursor from './components/SplashCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Features from './components/Features';
import TechStack from './components/TechStack';
import Architecture from './components/Architecture';
import Implementation from './components/Implementation';
import Impact from './components/Impact';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';
import InteractiveDemo from './components/InteractiveDemo';
import Dashboard from './components/Dashboard';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error('Component error:', error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ color: '#ef4444', padding: '20px', background: '#0a0f1c', minHeight: '100px', borderRadius: '8px', margin: '10px' }}>
          <strong>⚠ Error:</strong> {this.state.error?.message}
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  return (
    <Router>
      <div className="App">
        <ErrorBoundary>
          <SplashCursor />
        </ErrorBoundary>

        <Routes>
          {/* ── Main presentation site ── */}
          <Route path="/" element={
            <>
              <ErrorBoundary><Navbar /></ErrorBoundary>
              <ErrorBoundary><Hero /></ErrorBoundary>
              <ErrorBoundary><Problem /></ErrorBoundary>
              <ErrorBoundary><Solution /></ErrorBoundary>
              <ErrorBoundary><Features /></ErrorBoundary>
              <ErrorBoundary><HowItWorks /></ErrorBoundary>
              <ErrorBoundary><Architecture /></ErrorBoundary>
              <ErrorBoundary><TechStack /></ErrorBoundary>
              <ErrorBoundary><Implementation /></ErrorBoundary>
              <ErrorBoundary><Impact /></ErrorBoundary>
              <ErrorBoundary><Footer /></ErrorBoundary>
            </>
          } />

          {/* ── Live AgriRoute AI Dashboard ── */}
          <Route path="/dashboard" element={
            <ErrorBoundary>
              <Dashboard />
            </ErrorBoundary>
          } />

          {/* ── Animation demos ── */}
          <Route path="/demo" element={
            <ErrorBoundary>
              <InteractiveDemo />
            </ErrorBoundary>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
