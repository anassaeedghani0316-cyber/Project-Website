import React, { useEffect, useRef, useState } from 'react';
import about_image from '../assets/about_image.png';

const About = () => {
    const statsRef = useRef(null);
    const [counterAnimated, setCounterAnimated] = useState(false);
    const observerRef = useRef(null);

    const animateCounters = () => {
        const counters = document.querySelectorAll('[data-count]');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'), 10);
            if (isNaN(target)) return;

            let current = 0;
            const increment = target / 60;
            const duration = 2000;
            const stepTime = duration / 60;

            function updateCounter() {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current).toLocaleString();
                    setTimeout(updateCounter, stepTime);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            }

            updateCounter();
        });
    };

    useEffect(() => {
        // Create intersection observer
        observerRef.current = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animated');

                        // Trigger counter animation when stats section becomes visible
                        if (entry.target.classList.contains('stats-grid') && !counterAnimated) {
                            setTimeout(() => {
                                animateCounters();
                                setCounterAnimated(true);
                            }, 300);
                        }
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        // Observe all animate-on-scroll elements
        const animateElements = document.querySelectorAll('.animate-on-scroll');
        animateElements.forEach(el => {
            observerRef.current.observe(el);
        });

        // Cleanup function
        return () => {
            if (observerRef.current) {
                observerRef.current.disconnect();
            }
        };
    }, [counterAnimated]);

    return (
        <>
            <section id="about" className="about-section">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 order-lg-1 order-2">
                            <div className="about-image animate-on-scroll slide-left">
                                <div className="image-container">
                                    <img
                                        src={about_image}
                                        alt="Modern frozen food processing facility"
                                        className="about-img"
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            e.target.parentElement.innerHTML = '<div class="placeholder">🏭 Modern Frozen Food Processing Facility</div>';
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 order-lg-2 order-1">
                            <div className="about-content animate-on-scroll slide-right">
                                <h2>Quality, Freshness & Trust</h2>
                                <p>
                                    Pakeeza Frozen Foods has been serving premium quality frozen products for over a decade,
                                    combining traditional recipes with modern freezing technology to deliver exceptional
                                    taste and nutrition to your doorstep.
                                </p>
                                <p>
                                    Our state-of-the-art facilities maintain strict quality control standards,
                                    ensuring that every product meets international food safety guidelines.
                                    From farm to freezer, we guarantee freshness and quality.
                                </p>
                                <p>
                                    With a commitment to excellence and customer satisfaction, we have become
                                    a trusted name in the frozen food industry, serving thousands of happy
                                    customers across the region.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="stats-grid animate-on-scroll" ref={statsRef}>
                        <div className="stat-item hover-lift">
                            <span className="stat-number" data-count="500">0</span>
                            <span className="stat-label">Products Range</span>
                        </div>
                        <div className="stat-item hover-lift">
                            <span className="stat-number" data-count="10000">0</span>
                            <span className="stat-label">Happy Customers</span>
                        </div>
                        <div className="stat-item hover-lift">
                            <span className="stat-number" data-count="50">0</span>
                            <span className="stat-label">Team Members</span>
                        </div>
                        <div className="stat-item hover-lift">
                            <span className="stat-number" data-count="15">0</span>
                            <span className="stat-label">Years Experience</span>
                        </div>
                    </div>
                </div>
            </section>
            <hr/>
        </>


    );
};

export default About;