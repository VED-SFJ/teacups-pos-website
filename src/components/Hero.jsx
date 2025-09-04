import React from 'react';
import Slider from 'react-slick';
import { motion } from 'framer-motion';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const Hero = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 5000,
        fade: true,
        cssEase: 'linear'
    };
    const slides = [
        { image: '/images/hero-slide-1.jpg', title: 'The Modern POS for Tea Shops', subtitle: 'Streamline your sales, manage inventory, and understand your customers—all in one simple, beautiful system.' },
        { image: '/images/hero-slide-2.jpg', title: 'Designed for Elegance & Efficiency', subtitle: 'A user interface inspired by the calm and focus of tea culture. Fast, intuitive, and beautiful.' }
    ];
    return (
        <section className='hero-slider' id="hero">
            <Slider {...settings}>
                {slides.map((slide, index) => (
                    <div key={index}>
                        <div className="slide" style={{ backgroundImage: `url(${slide.image})` }}>
                            <motion.div
                                className="hero-content"
                                initial={{ opacity: 0, y: -50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                            >
                                <h1>{slide.title}</h1>
                                <p>{slide.subtitle}</p>
                            </motion.div>
                        </div>
                    </div>
                ))}
            </Slider>
        </section>
    );
};
export default Hero;