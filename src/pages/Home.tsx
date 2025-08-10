import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Home: React.FC = () => {
  const { t, currentLanguage } = useLanguage();
  
  const polaroidImages = [
    { id: 1, src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=400&fit=crop&crop=center', hashtags: '#nailart #beauty', rotation: '2deg' },
    { id: 2, src: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=400&h=400&fit=crop&crop=center', hashtags: '#manicure #luxury', rotation: '-3deg' },
    { id: 3, src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=400&fit=crop&crop=center', hashtags: '#pedicure #relax', rotation: '1deg' },
    { id: 4, src: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=400&h=400&fit=crop&crop=center', hashtags: '#naildesign #art', rotation: '-2deg' }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="floating-element"></div>
        <div className="floating-element"></div>
        
        <div className="hero-content">
          <motion.div 
            className="hero-text-content"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="hero-text" lang={currentLanguage}>{t('hero.title')}</h1>
            <p>{t('hero.subtitle')}</p>
            <div className="hero-buttons">
              <Link to="/reservation" className="btn btn-primary">
                {t('hero.bookAppointment')}
              </Link>
              <Link to="/services" className="btn btn-secondary">
                {t('hero.viewServices')}
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            className="hero-visual"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <div className="polaroid-grid">
              {polaroidImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  className="polaroid-card"
                  style={{ '--rotation': image.rotation } as React.CSSProperties}
                  initial={{ opacity: 0, y: 50, rotate: 0 }}
                  animate={{ opacity: 1, y: 0, rotate: parseFloat(image.rotation) }}
                  transition={{ 
                    duration: 0.6, 
                    delay: 0.4 + index * 0.1,
                    ease: "easeOut"
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    rotate: parseFloat(image.rotation) + 2
                  }}
                >
                  <img src={image.src} alt="Nail art showcase" />
                  <div className="polaroid-hashtags">{image.hashtags}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section">
        <div className="container">
          <motion.div 
            className="text-center mb-3"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>{t('features.title')}</h2>
            <p className="mt-1">{t('features.subtitle')}</p>
          </motion.div>
          
          <div className="grid grid-3">
            <motion.div 
              className="feature-card text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="feature-icon">✨</div>
              <h3>{t('features.premium.title')}</h3>
              <p>{t('features.premium.description')}</p>
            </motion.div>
            
            <motion.div 
              className="feature-card text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="feature-icon">🎨</div>
              <h3>{t('features.artistic.title')}</h3>
              <p>{t('features.artistic.description')}</p>
            </motion.div>
            
            <motion.div 
              className="feature-card text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="feature-icon">🌿</div>
              <h3>{t('features.atmosphere.title')}</h3>
              <p>{t('features.atmosphere.description')}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ background: 'var(--primary-cream)' }}>
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>{t('cta.title')}</h2>
            <p className="mt-2 mb-3">{t('cta.subtitle')}</p>
            <Link to="/reservation" className="btn btn-primary">
              {t('cta.bookNow')}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
