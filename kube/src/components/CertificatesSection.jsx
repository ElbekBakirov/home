import React from 'react';
import './CertificatesSection.css';

const certificates = [
    '/images/sertifikat2-BfTQyCtw.png.png',
    '/images/sertifikat4-C_micJnq.png.png',
    '/images/sertifikat2-BfTQyCtw.png.png',
    '/images/sertifikat4-C_micJnq.png.png',
];

const CertificatesSection = () => {
    return (
        <section className="certificates">
            <h2 className="cert-title">BIZNING SERTIFIKATLARIMIZ</h2>
            <div className="cert-grid">
                {certificates.map((cert, index) => (
                    <div key={index} className="cert-card">
                        <img src={cert} alt={`Certificate ${index + 1}`} />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CertificatesSection;
