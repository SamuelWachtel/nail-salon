import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const About: React.FC = () => {
  const { t, currentLanguage } = useLanguage();
  
  const aboutSections = [
    {
      number: "01",
      title: t('about.section.our.story.title'),
      description: t('about.section.our.story.description'),
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=400&fit=crop&crop=center"
    },
    {
      number: "02",
      title: t('about.section.our.mission.title'),
      description: t('about.section.our.mission.description'),
      image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=400&h=400&fit=crop&crop=center"
    },
    {
      number: "03",
      title: t('about.section.our.values.title'),
      description: t('about.section.our.values.description'),
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=400&fit=crop&crop=center"
    },
    {
      number: "04",
      title: t('about.section.our.commitment.title'),
      description: t('about.section.our.commitment.description'),
      image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=400&h=400&fit=crop&crop=center"
    }
  ];

  const stats = [
    { number: "5+", label: t('about.stats.years.excellence') },
    { number: "1000+", label: t('about.stats.happy.clients') },
    { number: "50+", label: t('about.stats.nail.art.designs') },
    { number: "100%", label: t('about.stats.satisfaction.rate') }
  ];

  return (
    <div className="about-page" lang={currentLanguage}>
      {/* Hero Section */}
      <section className="section" style={{ background: 'var(--primary-cream)', paddingTop: '120px' }}>
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1>{t('about.hero.title')}</h1>
            <p className="mt-2">{t('about.hero.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      {/* About Sections */}
      <section className="section">
        <div className="container">
          {aboutSections.map((section, index) => (
            <motion.div
              key={section.number}
              className={`about-section ${index % 2 === 0 ? 'left-image' : 'right-image'}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="about-content">
                <div className="section-number">{section.number}</div>
                <h2>{section.title}</h2>
                <p>{section.description}</p>
              </div>
              <div className="about-image">
                <div className="image-frame rounded-arch">
                  <img src={section.image} alt={section.title} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="section" style={{ background: 'var(--neutral-off-white)' }}>
        <div className="container">
          <motion.div 
            className="text-center mb-3"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>{t('about.stats.title')}</h2>
            <p>{t('about.stats.subtitle')}</p>
          </motion.div>

          <div className="grid grid-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="stat-item text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="section">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Meet Our Team</h2>
            <p className="mt-2 mb-3">Our talented nail artists are here to bring your vision to life</p>
            <a href="/team" className="btn btn-primary">
              Meet the Team
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
