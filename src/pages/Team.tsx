import React from 'react';
import { motion } from 'framer-motion';
import { useTeamMembers } from '../hooks/useApiData';

const Team: React.FC = () => {
  const { data: teamMembers, loading, error } = useTeamMembers();

  const values = [
    {
      icon: "✨",
      title: "Excellence",
      description: "We maintain the highest standards in every service we provide"
    },
    {
      icon: "🎨",
      title: "Creativity",
      description: "Our artists bring unique and innovative designs to life"
    },
    {
      icon: "🤝",
      title: "Care",
      description: "We treat every client with personalized attention and care"
    },
    {
      icon: "🌱",
      title: "Growth",
      description: "We continuously learn and evolve our skills and techniques"
    }
  ];

  return (
    <div className="team-page">
      {/* Hero Section */}
      <section className="section" style={{ background: 'var(--primary-cream)', paddingTop: '120px' }}>
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1>Meet Our Team</h1>
            <p className="mt-2">Talented professionals dedicated to making you feel beautiful</p>
          </motion.div>
        </div>
      </section>

      {/* Team Members */}
      <section className="section">
        <div className="container">
          <motion.div 
            className="text-center mb-3"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Our Nail Artists</h2>
            <p>Meet the talented team behind every beautiful nail design</p>
          </motion.div>

          {/* Loading State */}
          {loading && (
            <div className="text-center py-4">
              <div className="loading-spinner">Loading team members...</div>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="text-center py-4">
              <div className="error-message">
                Error loading team members: {error}
                <button onClick={() => window.location.reload()} className="btn btn-primary mt-2">
                  Retry
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-2">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                className="team-member"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="team-photo">
                  <img src={member.image} alt={member.name} />
                </div>
                <h3>{member.name}</h3>
                <p className="position">{member.position}</p>
                <p className="experience">{member.experience} experience</p>
                <div className="specialties">
                  <h4>Specialties:</h4>
                  <ul>
                    {member.specialties.map((specialty, idx) => (
                      <li key={idx}>{specialty}</li>
                    ))}
                  </ul>
                </div>
                <p className="bio">{member.bio}</p>
                <div className="certifications">
                  <h4>Certifications:</h4>
                  <ul>
                    {member.certifications.map((cert, idx) => (
                      <li key={idx}>{cert}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Values */}
      <section className="section" style={{ background: 'var(--neutral-off-white)' }}>
        <div className="container">
          <motion.div 
            className="text-center mb-3"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Our Team Values</h2>
            <p>The principles that guide our work and relationships</p>
          </motion.div>

          <div className="grid grid-4">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="value-card text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team */}
      <section className="section">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Join Our Team</h2>
            <p className="mt-2 mb-3">Are you a passionate nail artist looking to join our team?</p>
            <a href="/contact" className="btn btn-primary">
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Team;
