import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { useServices, useTeamMembers, useTimeSlots, useFormSubmission } from '../hooks/useApiData';

const Reservation: React.FC = () => {
  const { t } = useLanguage();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    artist: '',
    notes: ''
  });
  
  const { data: services } = useServices();
  const { data: artists } = useTeamMembers();
  const { timeSlots } = useTimeSlots(formData.date);
  const { submitReservation, resetForm } = useFormSubmission();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitReservation(formData);
      setFormData({
        name: '', email: '', phone: '', service: '', date: '', time: '', artist: '', notes: ''
      });
      resetForm();
    } catch (error) {
      console.error('Reservation submission failed:', error);
    }
  };

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  return (
    <div className="reservation-page">
      {/* Hero Section */}
      <section className="section" style={{ background: 'var(--primary-cream)', paddingTop: '120px' }}>
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1>{t('reservation.title')}</h1>
            <p className="mt-2">{t('reservation.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="contact-form">
                <h2>{t('reservation.form.title')}</h2>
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
                    <label htmlFor="phone" className="form-label">{t('reservation.form.phone.label')}</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="form-input"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="service" className="form-label">{t('reservation.form.service.label')}</label>
                    <select
                      id="service"
                      name="service"
                      className="form-select"
                      value={formData.service}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">{t('reservation.form.select.service')}</option>
                      {services.map(service => (
                        <option key={service.id} value={service.id}>
                          {service.name} - {service.duration} ({service.price})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="date" className="form-label">{t('reservation.form.date.label')}</label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      className="form-input"
                      value={formData.date}
                      onChange={handleInputChange}
                      min={getMinDate()}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="time" className="form-label">{t('reservation.form.time.label')}</label>
                    <select
                      id="time"
                      name="time"
                      className="form-select"
                      value={formData.time}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">{t('reservation.form.select.time')}</option>
                      {timeSlots.map(timeSlot => (
                        <option key={timeSlot.id} value={timeSlot.time}>{timeSlot.time}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="artist" className="form-label">{t('reservation.form.artist.label')}</label>
                    <select
                      id="artist"
                      name="artist"
                      className="form-select"
                      value={formData.artist}
                      onChange={handleInputChange}
                    >
                      <option value="">{t('reservation.form.no.preference')}</option>
                      {artists.map(artist => (
                        <option key={artist.id} value={artist.id}>
                          {artist.name} - {artist.specialties.join(', ')}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="notes" className="form-label">{t('reservation.form.notes.label')}</label>
                    <textarea
                      id="notes"
                      name="notes"
                      className="form-textarea"
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder={t('reservation.form.notes.placeholder')}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    {t('reservation.form.submit.button')}
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="booking-info">
                <h2>{t('reservation.info.title')}</h2>
                
                <div className="info-section">
                  <h3>📅 {t('reservation.info.appointment.title')}</h3>
                  <p>{t('reservation.info.appointment.description')}</p>
                  <ul>
                    <li>{t('reservation.info.hours.tuesday.friday')}</li>
                    <li>{t('reservation.info.hours.saturday')}</li>
                    <li>{t('reservation.info.hours.sunday')}</li>
                    <li>{t('reservation.info.hours.monday')}</li>
                  </ul>
                </div>

                <div className="info-section">
                  <h3>⏰ {t('reservation.info.duration.title')}</h3>
                  <p>{t('reservation.info.duration.description')}</p>
                  <ul>
                    <li>{t('reservation.info.duration.manicures')}</li>
                    <li>{t('reservation.info.duration.pedicures')}</li>
                    <li>{t('reservation.info.duration.extensions')}</li>
                    <li>{t('reservation.info.duration.nail.art')}</li>
                  </ul>
                </div>

                <div className="info-section">
                  <h3>💳 {t('reservation.info.payment.title')}</h3>
                  <p>{t('reservation.info.payment.description')}</p>
                </div>

                <div className="info-section">
                  <h3>❓ {t('reservation.info.questions.title')}</h3>
                  <p>{t('reservation.info.questions.description')}</p>
                  <p><strong>{t('contact.info.phone.main')}</strong></p>
                  <p><strong>{t('contact.info.email.info')}</strong></p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Policies Section */}
      <section className="section" style={{ background: 'var(--neutral-off-white)' }}>
        <div className="container">
          <motion.div 
            className="text-center mb-3"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>{t('reservation.policies.title')}</h2>
            <p>{t('reservation.policies.subtitle')}</p>
          </motion.div>

          <div className="grid grid-3">
            <motion.div 
              className="policy-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3>🕐 {t('reservation.policies.cancellation.title')}</h3>
              <p>{t('reservation.policies.cancellation.description')}</p>
            </motion.div>

            <motion.div 
              className="policy-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3>⏱️ {t('reservation.policies.late.title')}</h3>
              <p>{t('reservation.policies.late.description')}</p>
            </motion.div>

            <motion.div 
              className="policy-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3>👥 {t('reservation.policies.group.title')}</h3>
              <p>{t('reservation.policies.group.description')}</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reservation;
