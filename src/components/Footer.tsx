import React from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useSocialLinks } from '../hooks/useApiData';

const Footer: React.FC = () => {
  const { data: socialLinks } = useSocialLinks();
  const location = useLocation();
  const isAdminPage = location.pathname === '/admin';

  return (
    <footer 
      className="footer"
                   style={{
               position: isAdminPage ? 'fixed' : 'relative',
               bottom: isAdminPage ? 0 : 'auto',
               left: 0,
               right: 0,
               zIndex: isAdminPage ? 1000 : 'auto',
               backgroundColor: isAdminPage ? 'rgb(177, 149, 139)' : 'rgb(177 149 139)',
               borderTop: 'none',
               padding: isAdminPage ? '1rem 0' : 'auto',
               margin: isAdminPage ? 0 : 'auto',
               height: isAdminPage ? '80px' : 'auto'
             }}
    >
      <div className="container">
        <div className="footer-content">
          {/* Social Media Section - Hidden on Admin Page */}
          {!isAdminPage && (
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
          )}

          {/* Footer Info */}
          <div 
            className="footer-info"
            style={{
              borderTop: isAdminPage ? 'none' : undefined,
              paddingTop: isAdminPage ? '0' : undefined
            }}
          >
            <p>&copy; 2024 Cursor Nails. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
