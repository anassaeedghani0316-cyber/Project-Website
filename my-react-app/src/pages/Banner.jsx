import React from 'react'
import bg_image from '../assets/bg_image.png';

const Banner = () => {
     // Dark mode detection and handling
        function initializeDarkMode() {
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                document.body.classNameList.add('dark');
            }

            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
                if (event.matches) {
                    document.body.classNameList.add('dark');
                } else {
                    document.body.classNameList.remove('dark');
                }
            });
        }
    return (
        <>
            <section  id="home" className="hero-section" style={{ backgroundImage: `url(${bg_image})` }}>
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-xl-10">
                            <div className="hero-content">
                                <h1 className="hero-title animate-on-scroll">
                                    Welcome To
                                    <span className="text-gradient premium">Pakeeza Frozen Foods</span>
                                </h1>
                                <p className="hero-subtitle animate-on-scroll" style={{
                                    color: '#f8f9fa',
                                    padding: '15px 25px',
                                    borderRadius: '10px',
                                    fontSize: '1.3rem',
                                    fontWeight: '600',
                                    textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
                                }}>
                                    Premium quality frozen foods delivering freshness, taste, and nutrition to your table.
                                    From traditional delicacies to modern favorites, we bring you the finest frozen food
                                    experience.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <hr />
        </>
    )
}

export default Banner