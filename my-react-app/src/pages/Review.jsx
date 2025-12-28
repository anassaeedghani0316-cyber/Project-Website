import React, { useEffect, useRef } from 'react';

const Review = () => {
    const reviewsRef = useRef(null);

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

        // Observe all animation elements
        if (reviewsRef.current) {
            const elements = reviewsRef.current.querySelectorAll('.animate-on-scroll');
            elements.forEach(element => observer.observe(element));
        }

        return () => {
            if (reviewsRef.current) {
                const elements = reviewsRef.current.querySelectorAll('.animate-on-scroll');
                elements.forEach(element => observer.unobserve(element));
            }
        };
    }, []);

    const reviews = [
        {
            id: 1,
            rating: 5,
            text: "Excellent quality frozen chicken! The taste is amazing and it stays fresh for weeks. Pakeeza has become our go-to choice for all frozen food needs. Highly recommended!",
            author: "Sarah Ahmed",
            role: "Loyal Customer"
        },
        {
            id: 2,
            rating: 5,
            text: "The ready meals are fantastic! Perfect for busy weekdays. The biryani tastes just like homemade. Great packaging and delivery service too.",
            author: "Muhammad Khan",
            role: "Regular Customer"
        },
        {
            id: 3,
            rating: 5,
            text: "Amazing variety of frozen vegetables! Always fresh and perfectly frozen. The convenience of having quality vegetables available anytime is incredible.",
            author: "Fatima Sheikh",
            role: "Home Chef"
        },
        {
            id: 4,
            rating: 5,
            text: "Best frozen snacks in the market! The samosas are crispy and delicious. Perfect for unexpected guests. Quality and taste are consistently excellent.",
            author: "Ali Hassan",
            role: "Food Enthusiast"
        }
    ];

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, index) => (
            <i
                key={index}
                className={`fas fa-star ${index < rating ? 'filled' : 'empty'}`}
            ></i>
        ));
    };

    return (
        <>
            {/* Reviews Section */}
            <section id="reviews" className="reviews-section" ref={reviewsRef}>
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="section-title animate-on-scroll">Customer Reviews</h2>
                        <p className="section-subtitle animate-on-scroll">
                            What our valued customers say about our products and services.
                            Their satisfaction is our greatest achievement.
                        </p>
                    </div>
                    <div className="row g-4">
                        {reviews.map((review, index) => (
                            <div key={review.id} className="col-lg-6">
                                <div className={`review-card animate-on-scroll hover-lift delay-${index + 1}`}>
                                    <div className="review-rating">
                                        {renderStars(review.rating)}
                                    </div>
                                    <p className="review-text">
                                        "{review.text}"
                                    </p>
                                    <p className="review-author">
                                        - {review.author}, {review.role}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <hr />
            
        </>
    );
};

export default Review;