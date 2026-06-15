import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>
        
        <motion.div 
          className="about-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p>
            Hi, I'm Kishore, a passionate Machine Learning Engineer and Full-Stack Developer who enjoys building intelligent systems and scalable web applications. I thrive on solving complex problems and transforming innovative ideas into practical, real-world solutions through technology.
        </p>

        <p>
           With hands-on experience in Machine Learning, Artificial Intelligence, and Web Development, I create applications that combine data-driven intelligence with seamless user experiences. From developing robust backend systems to designing responsive user interfaces, I focus on building solutions that are both efficient and impactful.
        </p>

        <p>
         I am a continuous learner who enjoys exploring emerging technologies and expanding my technical expertise. Whether it's training and deploying machine learning models, developing full-stack applications, or tackling challenging problems, I am driven by curiosity, innovation, and a passion for creating meaningful digital experiences.
        </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
