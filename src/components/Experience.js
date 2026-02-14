import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaBriefcase, FaGraduationCap, FaTrophy, FaCertificate } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  
  

  const education = [
    {
      id: 1,
      degree: 'B.Tech. in Computer Engineering',
      institution: "SVKM's IOT, Dhule",
      period: '2018 - 2022',
      description: 'Specialized in Computer Engineering with focus on software development, web technologies and programming fundamentals.',
      achievements: ['Strong foundation in programming and software development', 'Developed expertise in modern web technologies and frameworks']
    }
  ];

  const certifications = [
    {
      id: 1,
      name: 'Data Analysis with Python',
      issuer: 'Programming Certification',
      date: '2023',
      icon: FaCertificate
    },
    {
      id: 2,
      name: 'Python Data Representations',
      issuer: 'Programming Certification',
      date: '2023',
      icon: FaCertificate
    },
    {
      id: 3,
      name: 'Python Programming Essentials',
      issuer: 'Programming Certification',
      date: '2023',
      icon: FaCertificate
    },
    {
      id: 4,
      name: 'Introduction to Web Development',
      issuer: 'Web Development Certification',
      date: '2022',
      icon: FaCertificate
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2>Education</h2>
         
        </motion.div>

        <div className="experience-content" ref={ref}>
        
           
         

          {/* Education */}
          <motion.div
            className="experience-section"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3>
              <FaGraduationCap />
              Education
            </h3>
            <div className="timeline">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  className="timeline-item"
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                >
                  <div className="timeline-marker education"></div>
                  <div className="timeline-content">
                    <div className="education-header">
                      <h4>{edu.degree}</h4>
                      <span className="institution">{edu.institution}</span>
                      <span className="period">{edu.period}</span>
                    </div>
                    <p className="education-description">{edu.description}</p>
                    
                    <div className="education-achievements">
                      <h5>Achievements:</h5>
                      <ul>
                        {edu.achievements.map((achievement, achievementIndex) => (
                          <li key={achievementIndex}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            className="experience-section"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            
            
            
          
          </motion.div>
        </div>

        <motion.div
          className="experience-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <h3>Ready to bring my experience to your team?</h3>
          <p>Let's discuss how my skills and experience can contribute to your next project.</p>
          <motion.button
            className="btn btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
          >
            Let's Talk
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
