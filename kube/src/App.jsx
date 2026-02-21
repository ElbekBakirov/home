import React, { useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProductBanner from './components/ProductBanner';
import AboutSection from './components/AboutSection';
import InstagramGrid from './components/InstagramGrid';
import ContactSection from './components/ContactSection';
import CertificatesSection from './components/CertificatesSection';
import Footer from './components/Footer';
import Antigravity from './components/Antigravity';
import './App.css';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <Header />
      <main>
        <div className="reveal"><HeroSection /></div>
        <div className="reveal"><ProductBanner /></div>
        <div className="reveal"><AboutSection /></div>
        <div className="reveal"><InstagramGrid /></div>
        <div className="reveal"><ContactSection /></div>
        <div className="reveal"><CertificatesSection /></div>
      </main>
      <Footer />
    </div>
  );
}

export default App
