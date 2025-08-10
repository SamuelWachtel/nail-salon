import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { useServices, useAddOns } from '../hooks/useApiData';

const Services: React.FC = () => {
  const { t } = useLanguage();
  const { data: services, loading: servicesLoading, error: servicesError } = useServices();
  const { data: addOns } = useAddOns();

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="section" style={{ background: 'var(--primary-cream)', paddingTop: '120px' }}>
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1>{t('services.hero.title')}</h1>
            <p className="mt-2">{t('services.hero.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section">
        <div className="container">
          <motion.div 
            className="text-center mb-3"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>{t('services.section.title')}</h2>
            <p>{t('services.section.subtitle')}</p>
          </motion.div>

                    {/* Services will load automatically via the useServices hook */}

          <div className="grid grid-3">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                className="service-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="service-icon">{service.icon}</div>
                <h3>{service.name}</h3>
                <p className="mb-2">{service.description}</p>
                <div className="service-price">
                  <span className="price">${service.price}</span>
                  <span className="duration">{service.duration}</span>
                </div>
                <ul className="service-features">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="section" style={{ background: 'var(--neutral-off-white)' }}>
        <div className="container">
          <motion.div 
            className="text-center mb-3"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>{t('services.addons.section.title')}</h2>
            <p>{t('services.addons.section.subtitle')}</p>
          </motion.div>

          <div className="addons-grid">
            {addOns.map((addon, index) => (
              <motion.div
                key={addon.name}
                className="addon-item"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <span className="addon-name">{addon.name}</span>
                <span className="addon-price">${addon.price}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="section">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>{t('services.cta.title')}</h2>
            <p className="mt-2 mb-3">{t('services.cta.subtitle')}</p>
            <div className="cta-buttons">
              <a href="/reservation" className="btn btn-primary">
                {t('services.cta.book.button')}
              </a>
              <a href="/contact" className="btn btn-secondary">
                {t('services.cta.contact.button')}
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
