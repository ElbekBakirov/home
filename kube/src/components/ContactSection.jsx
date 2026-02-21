import React from 'react';
import './ContactSection.css';

const ContactSection = () => {
    return (
        <section className="contact" id="contact">
            <div className="contact-container">
                <div className="contact-info">
                    <h2 className="contact-title">"AQVO" BILAN YANGICHA TA'MNI HIS ETING.</h2>
                    <p className="contact-desc">
                        Aqvo brendi sizni yangi ta’mlarni kashf etishga taklif etadi. Bizning mahsulotlarimiz har bir iste’molchiga sifatli va innovatsion yondashuv orqali yangi, o’ziga xos ta’mni taqdim etadi.
                    </p>
                    <div className="contact-details">
                        <p>Bog'lanish uchun telefon raqamlarimiz:</p>
                        <p>Tel: +998(93) 722-44-44</p>
                        <p>Tel: +998(95) 844-01-01</p>
                    </div>
                </div>

                <form className="contact-form">
                    <div className="form-row">
                        <input type="text" placeholder="Ismingiz" required />
                        <input type="text" placeholder="Familiyangiz" required />
                    </div>
                    <div className="form-row">
                        <input type="tel" placeholder="Telefon raqamingiz" required />
                        <input type="text" placeholder="Telegram username" />
                    </div>
                    <div className="form-row">
                        <input type="text" placeholder="Hudud" />
                        <select className="region-select">
                            <option value="">Xizmat turini tanlang</option>
                            <option value="delivery">Yetkazib berish</option>
                            <option value="wholesale">Ulgurji savdo</option>
                        </select>
                    </div>
                    <textarea placeholder="Xabar" rows="4"></textarea>
                    <button type="submit" className="submit-btn">Yuborish</button>
                </form>
            </div>
        </section>
    );
};

export default ContactSection;
