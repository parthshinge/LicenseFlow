
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import ComplianceScanner from './components/ComplianceScanner';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen text-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <ComplianceScanner />
      </main>
      <Footer />
    </div>
  );
}

export default App;
