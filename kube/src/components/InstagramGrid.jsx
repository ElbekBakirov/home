import React from 'react';
import './InstagramGrid.css';

const images = [
    '/images/4-B1ud6FZe.jpg.png',
    '/images/about-BdVU6kTM.jpg.png',
    '/images/4-B1ud6FZe.jpg.png',
    '/images/about-BdVU6kTM.jpg.png',
    '/images/4-B1ud6FZe.jpg.png',
    '/images/about-BdVU6kTM.jpg.png',
];

const InstagramGrid = () => {
    return (
        <section className="instagram-section">
            <div className="section-header">
                <div className="header-left">
                    <h2 className="grid-title">SIZNING AQVO BILAN LAHZALARINGIZ</h2>
                    <svg viewBox="0 0 200 60" width="120" height="40" className="brand-signature">
                        <text x="0" y="45" fontFamily="Montserrat" fontWeight="900" fontSize="35" fill="var(--primary-red)">AQVO</text>
                        <path d="M100,30 Q110,10 120,30 Q120,50 110,60 Q100,50 100,30" fill="var(--primary-red)" />
                    </svg>
                </div>
                <div className="header-right">
                    <button className="social-btn">Bizning Instagram</button>
                    <button className="social-btn">Bizning Telegram</button>
                </div>
            </div>

            <div className="bento-grid">
                {images.map((img, index) => (
                    <div key={index} className={`grid-item item-${index + 1}`}>
                        <img src={img} alt={`Social ${index}`} />
                        <div className="item-overlay">
                            <span className="instagram-icon">
                                <svg viewBox="0 0 24 24" width="24" height="24" fill="white">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                </svg>
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default InstagramGrid;
