import React from 'react';
import {
    FaPhone,
    FaEnvelope,
    FaMapMarkerAlt,
    FaFacebookF,
    FaInstagram,
    FaWhatsapp,
    FaYoutube
} from 'react-icons/fa';
import { useLocation } from "react-router-dom";
const Header = () => {
    const location = useLocation();

    // Hide Header on Login page
    if (location.pathname === "/login") {
        return null;
    }
    return (
        <>
            <div className="top-social-header">
                <div className="container">
                    <div className="top-social-header-content">
                        <div className="contact-info">
                            <a href="tel:+923350519279">
                                <FaPhone className="contact-icon" />
                                +92 335 0519 279
                            </a>
                            <a href="mailto:info@pakeezafrozen.com">
                                <FaEnvelope className="contact-icon" />
                                info@pakeezafrozen.com
                            </a>
                            <a href="https://maps.app.goo.gl/UpoXMuPMRaeWmWMt5" target="_blank" rel="noopener noreferrer">
                                <FaMapMarkerAlt className="contact-icon" />
                                Bahria Town, Phase 8,Sector F, Street no# 50, House no# 369, Safari Home
                            </a>
                        </div>
                        <div className="social-links">
                            <a href="#" title="Facebook" className="social-link">
                                <FaFacebookF className="social-icon" />
                            </a>
                            <a href="#" title="Instagram" className="social-link">
                                <FaInstagram className="social-icon" />
                            </a>
                            <a href="https://wa.me/923350519279" title="WhatsApp" className="social-link">
                                <FaWhatsapp className="social-icon" />
                            </a>
                            <a href="#" title="YouTube" className="social-link">
                                <FaYoutube className="social-icon" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Header