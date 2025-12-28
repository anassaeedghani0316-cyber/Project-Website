import React, { useState } from 'react';
import {
    MdLocationOn,
    MdPhone,
    MdEmail,
    MdSchedule,
    MdClose
} from 'react-icons/md';
import { FiSend } from "react-icons/fi";

const Contact = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [showModal, setShowModal] = useState(false);
    const [modalContent, setModalContent] = useState({
        title: '',
        body: '',
        type: 'success'
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate required fields
        if (!formData.fullName || !formData.email || !formData.subject || !formData.message) {
            showCustomModal({
                title: 'Validation Error',
                body: 'Please fill in all required fields.',
                type: 'error'
            });
            return;
        }

        // Simulate form submission
        showCustomModal({
            title: 'Success!',
            body: 'Thank you for your message. We will get back to you soon!',
            type: 'success'
        });

        // Reset form
        setFormData({
            fullName: '',
            email: '',
            phone: '',
            subject: '',
            message: ''
        });
    };

    const showCustomModal = (content) => {
        setModalContent(content);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
    };

    return (
        <>
            {/* Contact Section */}
            <section id="contact" className="contact-section bg-pattern">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="section-title animate-on-scroll">Get In Touch</h2>
                        <p className="section-subtitle animate-on-scroll">
                            Ready to order or have questions about our products?
                            We're here to help you with all your frozen food needs.
                        </p>
                    </div>
                    <div className="row g-4">
                        <div className="col-lg-7">
                            <form className="contact-form animate-on-scroll" onSubmit={handleSubmit}>
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="form-label">Full Name</label>
                                            <input
                                                type="text"
                                                name="fullName"
                                                className="form-control"
                                                placeholder="Enter your full name"
                                                value={formData.fullName}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="form-label">Email Address</label>
                                            <input
                                                type="email"
                                                name="email"
                                                className="form-control"
                                                placeholder="Enter your email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="form-label">Phone Number</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                className="form-control"
                                                placeholder="Enter your phone number"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="form-label">Subject</label>
                                            <select
                                                name="subject"
                                                className="form-control"
                                                value={formData.subject}
                                                onChange={handleInputChange}
                                                required
                                            >
                                                <option value="">Select a subject</option>
                                                <option value="order">Place an Order</option>
                                                <option value="inquiry">Product Inquiry</option>
                                                <option value="bulk">Bulk Orders</option>
                                                <option value="general">General Question</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Message</label>
                                    <textarea
                                        name="message"
                                        className="form-control"
                                        rows="6"
                                        placeholder="Tell us about your requirements..."
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        required
                                    ></textarea>
                                </div>
                                <button type="submit" className="btn-submit">
                                    <FiSend className="me-2" />
                                    Send Message
                                </button>
                            </form>
                        </div>
                        <div className="col-lg-5">
                            <div className="contact-info-card animate-on-scroll">
                                <h3 style={{ color: 'white', marginBottom: '2rem', fontSize: '1.75rem' }}>
                                    Contact Information
                                </h3>
                                <div className="contact-item">
                                    <div className="contact-icon">
                                        <MdLocationOn />
                                    </div>
                                    <div>
                                        <h5 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.25rem' }}>
                                            Address
                                        </h5>
                                        <p style={{ margin: 0, opacity: 0.9, fontSize: '1rem' }}>
                                           Bahria Town, Phase 8,Sector F, Street no# 50, House no# 369, Safari Home
                                        </p>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <div className="contact-icon">
                                        <MdPhone />
                                    </div>
                                    <div>
                                        <h5 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.25rem' }}>
                                            Phone
                                        </h5>
                                        <p style={{ margin: 0, opacity: 0.9, fontSize: '1rem' }}>
                                            +92 335 0519 279<br />+92 333 3148195
                                        </p>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <div className="contact-icon">
                                        <MdEmail />
                                    </div>
                                    <div>
                                        <h5 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.25rem' }}>
                                            Email
                                        </h5>
                                        <p style={{ margin: 0, opacity: 0.9, fontSize: '1rem' }}>
                                            info@pakeezafrozen.com
                                        </p>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <div className="contact-icon">
                                        <MdSchedule />
                                    </div>
                                    <div>
                                        <h5 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.25rem' }}>
                                            Business Hours
                                        </h5>
                                        <p style={{ margin: 0, opacity: 0.9, fontSize: '1rem' }}>
                                            Monday - Friday: 9:00 AM - 6:00 PM<br />
                                            Saturday: 10:00 AM - 4:00 PM<br />
                                            Sunday: Closed
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Custom Modal */}
            <div className={`custom-modal ${showModal ? 'show' : ''}`} onClick={closeModal}>
                <div className="custom-modal-content" onClick={(e) => e.stopPropagation()}>
                    <div className="custom-modal-header">
                        <h3 className="custom-modal-title">{modalContent.title}</h3>
                        <button className="custom-modal-close" onClick={closeModal}>
                            <MdClose />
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
            <hr />
        </>
    );
};

export default Contact;