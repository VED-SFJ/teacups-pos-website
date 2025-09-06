import React from 'react';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';

const PromoBanner = () => {
    return (
        <section id="promo-banner" className="section promo-section">
            <div className="promo-background" style={{ backgroundImage: `url('/images/product-3.jpg')` }}>
                <div className="promo-overlay"></div>
                <div className="container">
                    <motion.div 
                        className="promo-content"
                        initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h3 className="promo-subtitle">Teas And Coffee</h3>
                        <h2 className="promo-title">New Healthy Green Tea</h2>
                        <Link to="products" smooth={true} duration={500} offset={-80} className="btn btn-secondary">Shop Now</Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default PromoBanner;