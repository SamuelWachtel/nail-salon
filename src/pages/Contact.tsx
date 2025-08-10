import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { useContactInfo, useFormSubmission } from '../hooks/useApiData';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const { data: contactInfo, loading, error } = useContactInfo();
  const { submitContactForm, resetForm } = useFormSubmission();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitContactForm(formData);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSuccess(true);
      resetForm();
    } catch (error) {
      console.error('Form submission failed:', error);
    }
  };





  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="section" style={{ background: 'var(--primary-cream)', paddingTop: '120px' }}>
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1>{t('contact.hero.title')}</h1>
            <p className="mt-2">{t('contact.hero.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="contact-form">
                <h2>{t('contact.form.title')}</h2>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">{t('contact.form.name.label')}</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="form-input"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">{t('contact.form.email.label')}</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="form-input"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject" className="form-label">{t('contact.form.subject.label')}</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      className="form-input"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">{t('contact.form.message.label')}</label>
                    <textarea
                      id="message"
                      className="form-textarea"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      placeholder={t('contact.form.message.placeholder')}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    {t('contact.form.submit.button')}
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="contact-info">
                <h2>{t('contact.info.title')}</h2>
                
                {/* Loading State */}
                {loading && (
                  <div className="text-center py-4">
                    <div className="loading-spinner">Loading contact information...</div>
                  </div>
                )}

                {/* Error State */}
                {error && (
                  <div className="text-center py-4">
                    <div className="error-message">
                      Error loading contact information: {error}
                      <button onClick={() => window.location.reload()} className="btn btn-primary mt-2">
                        Retry
                      </button>
                    </div>
                  </div>
                )}

                {/* Success State */}
                {success && (
                  <div className="text-center py-4">
                    <div className="success-message">
                      Message sent successfully!
                    </div>
                  </div>
                )}

                {/* Contact Info Display */}
                {contactInfo && contactInfo.length > 0 && !loading && !error && (
                  contactInfo.map((info, index) => (
                    <motion.div
                      key={info.id}
                      className="info-item"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="info-icon">{info.icon}</div>
                      <div className="info-content">
                        <h3>{info.title}</h3>
                        {info.details.map((detail, idx) => (
                          <p key={idx}>{detail}</p>
                        ))}
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section" style={{ background: 'var(--neutral-off-white)' }}>
        <div className="container">
          <motion.div 
            className="text-center mb-3"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>{t('contact.map.title')}</h2>
            <p>{t('contact.map.subtitle')}</p>
          </motion.div>

          <motion.div
            className="map-container"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="map-placeholder">
              <div className="map-content">
                <h3>📍 Cursor Nails Salon</h3>
                <p>{t('contact.info.address.line1')}, {t('contact.info.address.line2')}</p>
                <p>{t('contact.info.address.line3')}</p>
                <div className="map-actions">
                  <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                    {t('contact.map.directions')}
                  </a>
                  <a href="tel:+15551234567" className="btn btn-primary">
                    {t('contact.map.call')}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container">
          <motion.div 
            className="text-center mb-3"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>{t('contact.faq.title')}</h2>
            <p>{t('contact.faq.subtitle')}</p>
          </motion.div>

          <div className="grid grid-2">
            <motion.div 
              className="faq-item"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3>What are your operating hours?</h3>
              <p>We're open Tuesday through Sunday, 9:00 AM to 6:00 PM. We're closed on Mondays.</p>
            </motion.div>

            <motion.div 
              className="faq-item"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3>Do I need to make an appointment?</h3>
              <p>Yes, we recommend booking an appointment in advance to ensure availability and minimize wait times.</p>
            </motion.div>

            <motion.div 
              className="faq-item"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3>What forms of payment do you accept?</h3>
              <p>We accept cash, credit cards, debit cards, and digital payments like Apple Pay and Google Pay.</p>
            </motion.div>

            <motion.div 
              className="faq-item"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3>Can I bring my own nail polish?</h3>
              <p>Yes, you're welcome to bring your own polish. However, we also have a wide selection of premium brands available.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
