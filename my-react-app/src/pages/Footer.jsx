import React, { useState } from 'react';
import { FaFacebookF } from 'react-icons/fa';
import { FaInstagram } from 'react-icons/fa';
import { FaWhatsapp } from 'react-icons/fa';
import { FaYoutube } from 'react-icons/fa';
import { FaLinkedinIn } from 'react-icons/fa';
import { FaPaperPlane } from 'react-icons/fa';
import { FaSpinner } from 'react-icons/fa';
import { MdLocationOn } from 'react-icons/md';
import { MdPhone } from 'react-icons/md';
import { MdEmail } from 'react-icons/md';
import { MdSchedule } from 'react-icons/md';
import { MdChevronRight } from 'react-icons/md';
import { GiMeat } from 'react-icons/gi';
import { GiFishCooked } from 'react-icons/gi';
import { GiKebabSpit } from 'react-icons/gi';
import { GiPizzaSlice } from "react-icons/gi";
import { GiCookie } from "react-icons/gi";
import { GiIceCreamCone } from "react-icons/gi";

// Import your logo - make sure to add the logo.jpg to your project
import logo from '../assets/logo.jpg';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [modalContent, setModalContent] = useState({
        title: '',
        body: '',
        type: 'success'
    });

    const showCustomModal = (content) => {
        setModalContent(content);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
    };

    const handleNewsletterSubmit = (e) => {
        e.preventDefault();

        if (!email.trim()) {
            showCustomModal({
                title: 'Error',
                body: 'Please enter your email address',
                type: 'error'
            });
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            showCustomModal({
                title: 'Error',
                body: 'Please enter a valid email address',
                type: 'error'
            });
            return;
        }

        setIsSubmitting(true);

        setTimeout(() => {
            showCustomModal({
                title: 'Subscription Success',
                body: 'Thank you for subscribing to our newsletter!',
                type: 'success'
            });
            setEmail('');
            setIsSubmitting(false);
        }, 1500);
    };

    return (
        <>
            <footer className="footer">
                <div className="footer-main">
                    <div className="container">
                        <div className="footer-grid">
                            <div className="footer-column">
                                <div className="footer-brand">
                                    <div className="footer-logo">
                                        <img
                                            src={logo}
                                            alt="Pakeeza Frozen Food Logo"
                                            className="footer-logo-img"
                                            onError={(e) => {
                                                e.target.style.display = 'none';
                                                e.target.parentNode.innerHTML = '<div class="footer-logo-fallback">PF</div>';
                                            }}
                                        />
                                    </div>
                                    <div className="footer-brand-text">
                                        <div className="footer-brand-main">
                                            <span className="footer-brand-first">PAKEEZA</span>
                                            <span className="footer-brand-second">FROZEN</span>
                                        </div>
                                    </div>
                                </div>
                                <p className="footer-description">
                                    Delivering premium quality frozen foods with authentic taste and nutrition.
                                    From traditional delicacies to modern favorites, we bring freshness to your table
                                    with every product.
                                </p>
                                <div className="footer-social">
                                    <a href="#" aria-label="Facebook" title="Facebook">
                                        <FaFacebookF />
                                    </a>
                                    <a href="#" aria-label="Instagram" title="Instagram">
                                        <FaInstagram />
                                    </a>
                                    <a href="#" aria-label="WhatsApp" title="WhatsApp">
                                        <FaWhatsapp />
                                    </a>
                                    <a href="#" aria-label="YouTube" title="YouTube">
                                        <FaYoutube />
                                    </a>
                                    <a href="#" aria-label="LinkedIn" title="LinkedIn">
                                        <FaLinkedinIn />
                                    </a>
                                </div>
                            </div>
                            <div className="footer-column">
                                <h5 className="footer-title">Quick Links</h5>
                                <ul className="footer-links">
                                    <li>
                                        <a href="#about">
                                            <MdChevronRight className="footer-link-icon" /> About Us
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#products">
                                            <MdChevronRight className="footer-link-icon" /> Our Products
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#team">
                                            <MdChevronRight className="footer-link-icon" /> Our Team
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#reviews">
                                            <MdChevronRight className="footer-link-icon" /> Reviews
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#contact">
                                            <MdChevronRight className="footer-link-icon" /> Contact Us
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <div className="footer-column">
                                <h5 className="footer-title">Product Categories</h5>
                                <ul className="footer-links">
                                    <li>
                                        <a href="#all-samosas">
                                            <GiMeat className="footer-link-icon" /> Samosas
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#all-rolls">
                                            <GiFishCooked className="footer-link-icon" /> Rolls
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#all-kababs">
                                            <GiKebabSpit className="footer-link-icon" /> Kababs
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#all-others">
                                            <GiPizzaSlice className="footer-link-icon" /> Other Products
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#products">
                                            <GiCookie className="footer-link-icon" /> Featured Items
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#categories">
                                            <GiIceCreamCone className="footer-link-icon" /> All Categories
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <div className="footer-column">
                                <h5 className="footer-title">Contact Info</h5>
                                <div className="footer-contact-info">
                                    <div className="footer-contact-item">
                                        <MdLocationOn className="footer-contact-icon" />
                                        <span>Bahria Town, Phase 8,Sector F, Street no# 50, House no# 369, Safari Home</span>
                                    </div>
                                    <div className="footer-contact-item">
                                        <MdPhone className="footer-contact-icon" />
                                        <span>+92 335 0519 279<br />+92 333 3148195</span>
                                    </div>
                                    <div className="footer-contact-item">
                                        <MdEmail className="footer-contact-icon" />
                                        <span>info@pakeezafrozen.com</span>
                                    </div>
                                    <div className="footer-contact-item">
                                        <MdSchedule className="footer-contact-icon" />
                                        <span>
                                            Monday - Friday: 9:00 AM - 6:00 PM<br />
                                            Saturday: 10:00 AM - 4:00 PM<br />
                                            Sunday: Closed
                                        </span>
                                    </div>
                                </div>
                                <div className="footer-newsletter">
                                    <h6 className="footer-newsletter-title">
                                        <MdEmail className="footer-newsletter-icon" />
                                        Newsletter
                                    </h6>
                                    <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
                                        <input
                                            type="email"
                                            name="email"
                                            className="newsletter-input"
                                            placeholder="Your email address"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                        <button
                                            type="submit"
                                            className="newsletter-btn"
                                            disabled={isSubmitting}
                                            aria-label="Subscribe to newsletter"
                                        >
                                            {isSubmitting ? (
                                                <FaSpinner className="newsletter-spinner" />
                                            ) : (
                                                <FaPaperPlane />
                                            )}
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <div className="container">
                        <div className="footer-bottom-content">
                            <p>&copy; 2025 Pakeeza Frozen Foods. All rights reserved.</p>
                            <div className="footer-bottom-links">
                                <a href="#">Privacy Policy</a>
                                <a href="#">Terms of Service</a>
                                <a href="#">Return Policy</a>
                                <a href="#">Sitemap</a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Custom Modal */}
            <div className={`custom-modal ${showModal ? 'show' : ''}`} onClick={closeModal}>
                <div className="custom-modal-content" onClick={(e) => e.stopPropagation()}>
                    <div className="custom-modal-header">
                        <h3 className="custom-modal-title">{modalContent.title}</h3>
                        <button className="custom-modal-close" onClick={closeModal} aria-label="Close modal">
                            ×
                        </button>
                    </div>
                    <div className="custom-modal-body">
                        {modalContent.body}
                    </div>
                    <div className="custom-modal-footer">
                        <button className="modal-btn modal-btn-primary" onClick={closeModal}>
                            OK
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Footer;