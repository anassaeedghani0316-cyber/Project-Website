import React, { useState, useEffect, useRef } from "react";
import {
    FaCheck,
    FaShoppingCart,
    FaSpinner,
    FaTimes,
    FaCheckCircle,
    FaExclamationCircle,
    FaPlus,
    FaMinus,
} from "react-icons/fa";

// Product Images
// Kababs Categories
import Chicken_Shami_Kabab from "../assets/Chicken_Shami_Kabab.jpg";
import Beef_Shami_Kabab from "../assets/Beef_Shami_Kabab.jpg";
import Chicken_Seekh from "../assets/Chicken_Seekh.png";

// ============= Custom hook for notifications =============
const useNotification = () => {
    const [notifications, setNotifications] = useState([]);

    const showNotification = (message, type = "success", duration = 3000) => {
        const id = Date.now();
        const notification = { id, message, type };

        setNotifications((prev) => [...prev, notification]);

        setTimeout(() => {
            setNotifications((prev) => prev.filter((n) => n.id !== id));
        }, duration);
    };

    const removeNotification = (id) => {
        setNotifications((prev) => prev.filter((n) => n.id !== id));
    };

    return { notifications, showNotification, removeNotification };
};

// ============= Notification Components =============
const NotificationContainer = ({ notifications, removeNotification }) => (
    <div className="notification-boxes">
        {notifications.map((notification) => (
            <Notification
                key={notification.id}
                notification={notification}
                onRemove={removeNotification}
            />
        ))}
    </div>
);

const Notification = ({ notification, onRemove }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const handleRemove = () => {
        setIsVisible(false);
        setTimeout(() => onRemove(notification.id), 300);
    };

    const getIcon = () => {
        switch (notification.type) {
            case "success":
                return <FaCheckCircle className="notification-icon" />;
            case "error":
            case "warning":
                return <FaExclamationCircle className="notification-icon" />;
            default:
                return <FaCheckCircle className="notification-icon" />;
        }
    };

    return (
        <div
            className={`notification notification-${notification.type} ${isVisible ? "show" : ""
                }`}
        >
            <div className="notification-content">
                {getIcon()}
                <span className="notification-message">{notification.message}</span>
                <button onClick={handleRemove} className="notification-close">
                    <FaTimes />
                </button>
            </div>
        </div>
    );
};

// ============= Product Card =============
const ProductCard = ({
    product,
    onAddToCart,
    isAdded,
    isLoading,
    animationDelay = 0,
}) => {
    const [isImageLoaded, setIsImageLoaded] = useState(false);
    const [imageError, setImageError] = useState(false);
    const [showQuantitySelector, setShowQuantitySelector] = useState(false);
    const [quantity, setQuantity] = useState(1);

    const handleImageLoad = () => {
        setIsImageLoaded(true);
    };

    const handleImageError = () => {
        setImageError(true);
        setIsImageLoaded(false);
    };

    const increaseQuantity = () => {
        if (quantity < 10) {
            setQuantity((prev) => prev + 1);
        }
    };

    const decreaseQuantity = () => {
        if (quantity > 1) {
            setQuantity((prev) => prev - 1);
        }
    };

    const handleAddToCartClick = () => {
        setShowQuantitySelector(true);
    };

    const handleConfirmAddToCart = () => {
        const productWithQuantity = {
            ...product,
            quantity,
        };
        onAddToCart(productWithQuantity);
        setShowQuantitySelector(false);
        setQuantity(1); // Reset quantity for next time
    };

    const handleCancelQuantity = () => {
        setShowQuantitySelector(false);
        setQuantity(1);
    };

    return (
        <div
            className="product-card-wrapper animate-on-scroll hover-lift"
            style={{ animationDelay: `${animationDelay}s` }}
        >
            <div className="product-card">
                {/* Product Image Container */}
                <div className="product-img-wrapper">
                    {!imageError && product.image ? (
                        <>
                            {!isImageLoaded && (
                                <div className="image-loading">
                                    <FaSpinner className="loading-spinner" />
                                    <span>Loading...</span>
                                </div>
                            )}
                            <img
                                src={product.image}
                                alt={product.name}
                                className={`product-img ${isImageLoaded ? "loaded" : ""}`}
                                onLoad={handleImageLoad}
                                onError={handleImageError}
                                loading="lazy"
                            />
                        </>
                    ) : (
                        <div className="product-img-placeholder">
                            <div className="placeholder-icon">📦</div>
                            <span>No Image Available</span>
                        </div>
                    )}

                    {/* Product Overlay */}
                    <div className="product-overlay">
                        <span>{product.name}</span>
                    </div>
                </div>

                {/* Product Info */}
                <div className="product-info">
                    <h5 className="product-title">{product.name}</h5>

                    {/* Price and Add to Cart */}
                    <div className="product-footer">
                        <div className="price-items">
                            <span className="price">PKP {product.price}</span>
                        </div>

                        {!showQuantitySelector ? (
                            <button
                                className={`add-to-cart-btn ${isAdded ? "added" : ""} ${isLoading ? "loading" : ""
                                    }`}
                                onClick={handleAddToCartClick}
                                disabled={isLoading || isAdded}
                                aria-label={`Add ${product.name} to cart`}
                            >
                                {isLoading ? (
                                    <>
                                        <FaSpinner className="spinner mr-2" />
                                        Adding...
                                    </>
                                ) : isAdded ? (
                                    <>
                                        <FaCheck className="mr-2" />
                                        Added!
                                    </>
                                ) : (
                                    <>
                                        <FaShoppingCart className="mr-2" />
                                        Add to Cart
                                    </>
                                )}
                            </button>
                        ) : (
                            <div className="quantity-selector">
                                <div className="quantity-controls">
                                    <button
                                        className="quantity-btn"
                                        onClick={decreaseQuantity}
                                        disabled={quantity <= 1}
                                        aria-label="Decrease quantity"
                                    >
                                        <FaMinus />
                                    </button>
                                    <div className="quantity-display">
                                        <span className="quantity-number">{quantity}</span>
                                        <span className="quantity-label">Packet(s)</span>
                                    </div>
                                    <button
                                        className="quantity-btn"
                                        onClick={increaseQuantity}
                                        disabled={quantity >= 10}
                                        aria-label="Increase quantity"
                                    >
                                        <FaPlus />
                                    </button>
                                </div>
                                <div className="quantity-actions">
                                    <button
                                        className="quantity-cancel-btn"
                                        onClick={handleCancelQuantity}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        className="quantity-confirm-btn"
                                        onClick={handleConfirmAddToCart}
                                        disabled={isLoading}
                                    >
                                        {isLoading ? (
                                            <FaSpinner className="spinner mr-2" />
                                        ) : (
                                            <>
                                                <FaShoppingCart className="mr-2" />
                                                Add {quantity} Packet{quantity > 1 ? "s" : ""}
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

// ============= Main Kababs Component =============
const Kababs = ({ onAddToCart }) => {
    const [addedIds, setAddedIds] = useState({});
    const [loadingIds, setLoadingIds] = useState({});
    const { notifications, showNotification, removeNotification } =
        useNotification();
    const sectionRef = useRef(null);

    // Kababs data
    const kababsData = [
        {
            id: "chicken-shami-kabab",
            name: "Chicken Shami Kabab (12 Pieces)",
            price: 400,
            image: Chicken_Shami_Kabab,
        },
        {
            id: "beef-shami-kabab",
            name: "Beef Shami Kabab (12 Pieces)",
            price: 475,
            image: Beef_Shami_Kabab,
        },
        {
            id: "chicken-seekh-kabab",
            name: "Chicken Seekh Kabab (10 Pieces)",
            price: 575,
            image: Chicken_Seekh,
        },
    ];

    // Animation on scroll
    useEffect(() => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px",
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("animate");
                }
            });
        }, observerOptions);

        if (sectionRef.current) {
            const elements =
                sectionRef.current.querySelectorAll(".animate-on-scroll");
            elements.forEach((element) => observer.observe(element));
        }

        return () => {
            if (sectionRef.current) {
                const elements =
                    sectionRef.current.querySelectorAll(".animate-on-scroll");
                elements.forEach((element) => observer.unobserve(element));
            }
        };
    }, []);

    const handleAddToCart = async (product) => {
        setLoadingIds((prev) => ({ ...prev, [product.id]: true }));

        try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 800));

            if (onAddToCart) {
                onAddToCart(product);
            }

            showNotification(
                `${product.quantity} packet(s) of ${product.name} added to cart successfully!`,
                "success"
            );

            setAddedIds((prev) => ({ ...prev, [product.id]: true }));

            // Reset added state after 3 seconds
            setTimeout(() => {
                setAddedIds((prev) => ({ ...prev, [product.id]: false }));
            }, 3000);
        } catch (error) {
            showNotification(
                "Failed to add product to cart. Please try again.",
                "error"
            );
        } finally {
            setLoadingIds((prev) => ({ ...prev, [product.id]: false }));
        }
    };

    return (
        <>
            <NotificationContainer
                notifications={notifications}
                removeNotification={removeNotification}
            />

            <section
                className="other-products-section"
                id="kababs"
                ref={sectionRef}
            >
                <div className="wrapper-narrow">
                    {/* Section Header */}
                    <div className="section-header">
                        <h2 className="section-title animate-on-scroll">
                            Kababs Collection
                        </h2>
                        <p className="section-subtitle animate-on-scroll">
                            Discover our range of delicious Kababs made with the finest
                            ingredients and authentic recipes for a perfect taste every time.
                        </p>
                    </div>

                    {/* Products Grid */}
                    <div className="products-grid">
                        {kababsData.map((product, index) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={handleAddToCart}
                                isAdded={!!addedIds[product.id]}
                                isLoading={!!loadingIds[product.id]}
                                animationDelay={index * 0.1}
                            />
                        ))}
                    </div>
                </div>
            </section>
            <hr />
        </>
    );
};

export default Kababs;