import React from 'react';
import './Header.css';

const Header = () => {
    return (
        <header className="header glass">
            <div className="header-container">
                <nav className="nav-left">
                    <a href="#home">Bosh sahifa</a>
                    <a href="#about">Biz haqimizda</a>
                </nav>

                <div className="logo">
                    <img src="/images/logo-dac03tgN.png.png" alt="" className="brand-logo" />
                </div>
                <div className="nav-right">
                    <select className="lang-switcher">
                        <option value="uz">UZB</option>
                        <option value="ru">RUS</option>
                        <option value="en">ENG</option>
                    </select>
                    <button className="contact-btn">Bog'lanish</button>
                </div>
            </div>
        </header>
    );
};

export default Header;
