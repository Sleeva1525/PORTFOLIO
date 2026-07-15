// src/App.jsx
import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Education from './components/Education/Education';
import Internships from './components/Internships/Internships'; // Separate component
import Certifications from './components/Certifications/Certifications'; // Separate component
import Contact from './components/Contact/Contact';
import './index.css';

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <div id="home">
        <Hero />
      </div>
      <About />
      <Skills />
      <Projects />
      <Education />
      <Internships />
      <Certifications />
      <Contact />
    </div>
  );
}

export default App;