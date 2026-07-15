// src/components/Footer/Footer.jsx
import React from 'react';
import { profileData } from '../../data/profile';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="global-footer">
      <div className="footer-container">
        <div className="footer-left">
          <span className="footer-logo">{profileData.personal.name}</span>
        </div>
        <div className="footer-right">
          <p className="credit">Designed & Developed by Sleeva.</p>
          <p className="copyright">&copy; 2026. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;