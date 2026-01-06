
import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar glass">
      <div className="container flex justify-between items-center" style={{ height: '80px' }}>
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="logo-icon flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <span className="logo-text">LicenseFlow</span>
        </div>

        {/* Desktop Menu */}
        <div className="nav-menu hidden md:flex items-center gap-8">
          <a href="#home" className="nav-link">Home</a>
          <a href="#features" className="nav-link">Features</a>
          <a href="#demo" className="nav-link">Scanner</a>
          <a href="#pricing" className="nav-link">Pricing</a>
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <button className="btn btn-primary">
            Get Started
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {isOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mobile-menu glass">
          <a href="#home" className="nav-link block p-4">Home</a>
          <a href="#features" className="nav-link block p-4">Features</a>
          <a href="#demo" className="nav-link block p-4">Scanner</a>
          <a href="#pricing" className="nav-link block p-4">Pricing</a>
          <div className="p-4">
            <button className="btn btn-primary w-full">Get Started</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
