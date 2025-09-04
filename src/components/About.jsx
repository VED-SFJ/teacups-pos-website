import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div 
            className="about-grid"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ staggerChildren: 0.3 }}
        >
          <motion.div className="about-image" variants={{ offscreen: { x: -100, opacity: 0 }, onscreen: { x: 0, opacity: 1, transition: { duration: 0.8 } } }}>
            <img src="/images/about-pos.jpg" alt="POS system in a cafe" />
          </motion.div>
          <motion.div className="about-content" variants={{ offscreen: { x: 100, opacity: 0 }, onscreen: { x: 0, opacity: 1, transition: { duration: 0.8 } } }}>
            <h2 className="section-title">About The Project</h2>
            <p>The Teacups POS System is a capstone project developed to address the unique challenges faced by modern tea shops. Traditional POS systems are often generic and fail to cater to the specific needs of businesses that manage complex inventories like loose-leaf teas, custom blends, and accessories.</p>
            <p>Our solution provides a simple, intuitive interface for staff and powerful backend tools for managers, ensuring smooth operations from checkout to closing.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
export default About;