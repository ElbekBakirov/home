import React from 'react';
import './AboutSection.css';

const AboutSection = () => {
    return (
        <section className="about" id="about">
            <div className="about-content">
                <h2 className="about-title">AQVO BRENDI HAQIDA</h2>
                <div className="about-text-container">
                    <p className="about-text">
                        Aqvo – sifat va halollikni o'zida mujassam etgan, innovatsion yondashuv orqali mahsulotlarini yangicha ta'm va zamonaviy dizaynda taqdim etuvchi brend. O'zbekistonda birinchi bo'lib jiz mahsulotlarini yuqori sifat va halollik tamoyillariga asoslangan holda ishlab chiqarishni yo'lga qo'ygan Aqvo, mijozlar ishonchini qozonib kelmoqda.
                    </p>
                </div>
                <div className="about-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
            <div className="about-bg-overlay"></div>
        </section>
    );
};

export default AboutSection;
