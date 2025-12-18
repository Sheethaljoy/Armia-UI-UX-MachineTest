import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import ContentSections from './components/ContentSections';
import CTASection from './components/CTASection';
import Partners from './components/Partners';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Features />
      <ContentSections />
      <CTASection />
      <Partners />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;
