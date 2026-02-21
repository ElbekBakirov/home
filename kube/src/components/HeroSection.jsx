import React from 'react';
import Threads from './Threads';
import './HeroSection.css';

const HeroSection = () => {
    return (
        <section className="hero">
            {/* Threads — cursor-reactive flowing lines (React Bits inspired) */}
            <Threads
                color={[139, 16, 16]}
                amplitude={1.2}
                distance={0}
                enableMouseInteraction={true}
            />

            <div className="hero-overlay" />

            <div className="hero-content">
                <h1 className="hero-title">TABIIY MAHSULOTLAR</h1>

                <div className="hero-bottom">
                    <p className="hero-description">
                        AQVO - O'zbekistonda birinchi bo'lib sifat va halollikni o'zida mujassam etgan,
                        Jiz mahsulotlarini yangicha ta'm va zamonaviy dizaynda taqdim etuvchi yetakchi brend.
                    </p>

                    <div className="hero-icon-container">
                        <img
                            src="/images/logo-dac03tgN.png.png"
                            alt=""
                            className="hero-brand-logo"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
