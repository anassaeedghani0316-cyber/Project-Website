import React, { useState, useEffect, useRef } from 'react';
import { 
    FaCheck, 
    FaShoppingCart, 
    FaSpinner,
    FaMinus,
    FaPlus
} from 'react-icons/fa';
// Product Images
// Samosas Categories
import aloo from '../assets/aloo.jpeg';
import bihari_samosa from '../assets/bihari_samosa.jpg';
import chicken_samosa from '../assets/chicken_samosa.jpeg';
import Chicken_Tikka_Samosa from '../assets/Chicken_Tikka_Samosa.png';
import Vegetable_Cheese_Samosa from '../assets/Vegetable_Cheese_Samosa.jpg';
import beef_samosa from '../assets/beef_samosa.jpg';
// ------------------------------------------------`

// Product Card Component
const ProductCard = ({ product, onAddToCart, isAdded, isLoading, quantity, onQuantityChange }) => {
    const [isImageLoaded, setIsImageLoaded] = useState(false);
    const [imageError, setImageError] = useState(false);
    const [localQuantity, setLocalQuantity] = useState(1);

    const handleImageLoad = () => {
        setIsImageLoaded(true);
    };

    const handleImageError = () => {
        setImageError(true);
        setIsImageLoaded(false);
    };

    const handleQuantityChange = (type) => {
        if (type === 'increment') {
            setLocalQuantity(prev => Math.min(prev + 1, 10)); // Max 10 packets
        } else if (type === 'decrement') {
            setLocalQuantity(prev => Math.max(prev - 1, 1)); // Min 1 packet
        }
    };

    const handleAddToCart = () => {
        onAddToCart(product, localQuantity);
    };

    return (
        <div className="product-card-wrapper">
            <div className="product-card">
                {/* Product Image */}
                <div className="product-img-box">
                    {!imageError ? (
                        <>
                            {!isImageLoaded && (
                                <div className="image-loading">
                                    <FaSpinner className="loading-spinner" />
                                </div>
                            )}
                            <img
                                src={product.img}
                                alt={product.label}
                                className={`product-img ${isImageLoaded ? 'loaded' : ''}`}
                                onLoad={handleImageLoad}
                                onError={handleImageError}
                                loading="lazy"
                            />
                        </>
                    ) : (
                        <div className="product-img-placeholder">
                            <FaShoppingCart className="placeholder-icon" />
                            <span>Image not available</span>
                        </div>
                    )}
                    
                    <div className="product-overlay">
                        <span>{product.label}</span>
                    </div>
                </div>

                {/* Product Info */}
                <div className="product-info">
                    <h5 className="product-title">{product.name}</h5>

                    {/* Price */}
                    <div className="price-section-title">
                        <span className="product-price">PKP {product.price}</span>
                    </div>

                    {/* Quantity Selector */}
                    <div className="quantity-selector">
                        <div className="quantity-label">Packets:</div>
                        <div className="quantity-controls">
                            <button 
                                className="quantity-btn"
                                onClick={() => handleQuantityChange('decrement')}
                                disabled={localQuantity <= 1}
                            >
                                <FaMinus />
                            </button>
                            <span className="quantity-value">{localQuantity}</span>
                            <button 
                                className="quantity-btn"
                                onClick={() => handleQuantityChange('increment')}
                                disabled={localQuantity >= 10}
                            >
                                <FaPlus />
                            </button>
                            <span className="quantity-unit">(12 pieces each)</span>
                        </div>
                    </div>

                    {/* Price Calculation */}
                    <div className="price-calculation">
                        <div className="calculation-row">
                            <span>{localQuantity} × 12 pieces</span>
                            <span>{localQuantity * 12} pieces</span>
                        </div>
                        <div className="calculation-row total-price">
                            <span>Total:</span>
                            <span>PKP {product.price * localQuantity}</span>
                        </div>
                    </div>

                    {/* Add to Cart */}
                    <div className="product-footer">
                        <button
                            className={`add-to-cart-btn ${isAdded ? 'added' : ''} ${isLoading ? 'loading' : ''}`}
                            onClick={handleAddToCart}
                            disabled={isLoading || isAdded}
                        >
                            {isLoading ? (
                                <FaSpinner className="spinner" />
                            ) : isAdded ? (
                                <>
                                    <FaCheck className="mr-2" />
                                    Added {localQuantity} Packet{localQuantity > 1 ? 's' : ''}
                                </>
                            ) : (
                                <>
                                    <FaShoppingCart className="mr-2" />
                                    Add {localQuantity} Packet{localQuantity > 1 ? 's' : ''} to Cart
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Main Samosas Component
const Samosa = ({ onAddToCart }) => {
    const [addedIds, setAddedIds] = useState({});
    const [loadingIds, setLoadingIds] = useState({});
    const [quantities, setQuantities] = useState({});
    const sectionRef = useRef(null);

    // Enhanced product data
    const enhancedProducts = [
        {
            id: 'aloo-samosa',
            name: 'Aloo Samosa',
            label: 'Aloo Samosa',
            price: 200,
            pieces: 12,
            img: aloo
        },
        {
            id: 'bihari-samosa',
            name: 'Bihari Samosa',
            label: 'Bihari Samosa',
            price: 250,
            pieces: 12,
            img: bihari_samosa
        },
        {
            id: 'chicken-samosa',
            name: 'Chicken Samosa',
            label: 'Chicken Samosa',
            price: 350,
            pieces: 12,
            img: chicken_samosa
        },
        {
            id: 'chicken-tikka-samosa',
            name: 'Chicken Tikka Samosa',
            label: 'Chicken Tikka Samosa',
            price: 350,
            pieces: 12,
            img: Chicken_Tikka_Samosa
        },
        {
            id: 'veg-cheese-samosa',
            name: 'Vegetable Cheese Samosa',
            label: 'Vegetable Cheese Samosa',
            price: 300,
            pieces: 12,
            img: Vegetable_Cheese_Samosa
        },
        {
            id: 'beef-samosa',
            name: 'Beef Samosa',
            label: 'Beef Samosa',
            price: 375,
            pieces: 12,
            img: beef_samosa
        }
    ];

    // Animation on scroll
    useEffect(() => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, observerOptions);

        if (sectionRef.current) {
            const elements = sectionRef.current.querySelectorAll('.animate-on-scroll');
            elements.forEach(element => observer.observe(element));
        }

        return () => {
            if (sectionRef.current) {
                const elements = sectionRef.current.querySelectorAll('.animate-on-scroll');
                elements.forEach(element => observer.unobserve(element));
            }
        };
    }, []);

    const handleAddToCart = async (product, quantity) => {
        setLoadingIds(prev => ({ ...prev, [product.id]: true }));
        setQuantities(prev => ({ ...prev, [product.id]: quantity }));

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));

        // Call parent's onAddToCart if provided
        if (onAddToCart) {
            onAddToCart(product, quantity);
        }

        // Show notification
        alert(`${quantity} packet${quantity > 1 ? 's' : ''} of ${product.name} added to cart successfully!\nTotal: PKP ${product.price * quantity}`);

        // Update states
        setAddedIds(prev => ({ ...prev, [product.id]: true }));
        setLoadingIds(prev => ({ ...prev, [product.id]: false }));

        // Reset added state after 3 seconds
        setTimeout(() => {
            setAddedIds(prev => ({ ...prev, [product.id]: false }));
        }, 3000);
    };

    return (
        <>
            <section className="samosas-section" id="samosas" ref={sectionRef}>
                <div className="boxes">
                    {/* Section Header */}
                    <div className="section-header">
                        <h2 className="section-title animate-on-scroll">
                            Premium Samosas Collection
                        </h2>
                        <p className="section-subtitle animate-on-scroll" style={{ color: 'rgb(156, 163, 175)' }}>
                            Discover our handcrafted samosas made with the finest ingredients and traditional recipes.
                            Each packet contains 12 pieces. Select quantity and add to cart.
                        </p>
                    </div>

                    {/* Products Grid */}
                    <div className="products-grid">
                        {enhancedProducts.map((product) => (
                            <div key={product.id} className="product-grid-item">
                                <ProductCard
                                    product={product}
                                    onAddToCart={handleAddToCart}
                                    isAdded={addedIds[product.id]}
                                    isLoading={loadingIds[product.id]}
                                    quantity={quantities[product.id] || 1}
                                    onQuantityChange={(newQuantity) => setQuantities(prev => ({ ...prev, [product.id]: newQuantity }))}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <hr />
        </>
    );
};

export default Samosa;