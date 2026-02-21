import React from 'react';
import './ProductBanner.css';

const products = [
    { id: 1, name: 'TABIIY', flavor: 'TIL', image: '/images/4-B1ud6FZe.jpg.png' },
    { id: 2, name: 'TIL', flavor: '', image: '/images/4-B1ud6FZe.jpg.png' },
    { id: 3, name: 'AKVO', flavor: 'JIZ', image: '/images/4-B1ud6FZe.jpg.png' },
    { id: 4, name: "TUSHO'NKA", flavor: '', image: '/images/4-B1ud6FZe.jpg.png' },
];

// Duplicate for seamless loop
const allProducts = [...products, ...products];

const ProductBanner = () => {
    return (
        <section className="product-banner">
            <div className="banner-track">
                {allProducts.map((product, i) => (
                    <div key={i} className="banner-item">
                        <img src={product.image} alt={product.name} className="product-img" />
                        <div className="product-info">
                            <span className="product-tag">{product.name}</span>
                            {product.flavor && <h3 className="product-flavor">{product.flavor}</h3>}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProductBanner;
