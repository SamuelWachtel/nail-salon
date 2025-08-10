import React from 'react';
import { motion } from 'framer-motion';
import { useSocialLinks } from '../hooks/useApiData';

const Footer: React.FC = () => {
  const { data: socialLinks } = useSocialLinks();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Social Media Section */}
          <div className="social-section">
            <h3>Follow Us</h3>
            <p>Stay updated with our latest nail art designs and special offers</p>
            
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  style={{ background: social.color }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    scale: 1.1,
                    y: -3
                  }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Footer Info */}
          <div className="footer-info">
            <p>&copy; 2024 Cursor Nails. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
