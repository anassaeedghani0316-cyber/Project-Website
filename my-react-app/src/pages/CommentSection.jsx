import React, { useState, useEffect, useRef } from 'react';
import { FaStar, FaComments, FaPlus, FaPaperPlane, FaTrash, FaSpinner, FaUser } from 'react-icons/fa';

const CommentSection = ({ productId = "general" }) => {
    const [comments, setComments] = useState([]);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [newComment, setNewComment] = useState({
        name: '',
        email: '',
        comment: '',
        rating: 5
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [notification, setNotification] = useState(null);
    const notificationRef = useRef(null);

    // Load comments from localStorage on component mount
    useEffect(() => {
        const savedComments = localStorage.getItem(`comments_${productId}`);
        if (savedComments) {
            try {
                setComments(JSON.parse(savedComments));
            } catch (error) {
                console.error('Error loading comments:', error);
                setComments([]);
            }
        }
    }, [productId]);

    // Auto-hide notification
    useEffect(() => {
        if (notification) {
            const timer = setTimeout(() => {
                setNotification(null);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [notification]);

    const showNotification = (message, type = 'success') => {
        setNotification({ message, type });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewComment(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleRatingChange = (rating) => {
        setNewComment(prev => ({
            ...prev,
            rating: rating
        }));
    };

    const validateForm = () => {
        const { name, email, comment } = newComment;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name.trim()) {
            showNotification('Please enter your name', 'error');
            return false;
        }

        if (!emailRegex.test(email.trim())) {
            showNotification('Please enter a valid email', 'error');
            return false;
        }

        if (!comment.trim() || comment.trim().length < 10) {
            showNotification('Please write at least 10 characters in your comment', 'error');
            return false;
        }

        if (comment.trim().length > 500) {
            showNotification('Comment should not exceed 500 characters', 'error');
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsSubmitting(true);

        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        const comment = {
            id: Date.now(),
            name: newComment.name.trim(),
            email: newComment.email.trim(),
            comment: newComment.comment.trim(),
            rating: newComment.rating,
            date: new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }),
            time: new Date().toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit'
            })
        };

        const updatedComments = [comment, ...comments];
        setComments(updatedComments);
        localStorage.setItem(`comments_${productId}`, JSON.stringify(updatedComments));
        
        setNewComment({ name: '', email: '', comment: '', rating: 5 });
        setIsFormOpen(false);
        setIsSubmitting(false);
        showNotification('Comment added successfully!', 'success');
    };

    const deleteComment = (commentId) => {
        if (window.confirm('Are you sure you want to delete this comment?')) {
            const updatedComments = comments.filter(comment => comment.id !== commentId);
            setComments(updatedComments);
            localStorage.setItem(`comments_${productId}`, JSON.stringify(updatedComments));
            showNotification('Comment deleted successfully', 'success');
        }
    };

    const renderStars = (rating, interactive = false, onRatingClick = null) => {
        return Array.from({ length: 5 }, (_, index) => (
            <FaStar
                key={index}
                className={`star-icon ${index < rating ? 'filled' : 'empty'} ${interactive ? 'interactive' : ''}`}
                onClick={() => interactive && onRatingClick && onRatingClick(index + 1)}
                style={{ cursor: interactive ? 'pointer' : 'default' }}
            />
        ));
    };

    return (
        <div className="comment-section-container">
            {notification && (
                <div className={`notification notification-${notification.type} show`} ref={notificationRef}>
                    {notification.message}
                </div>
            )}
            
            <div className="comment-section">
                <div className="comment-header">
                    <h3 className="comment-title">
                        <FaComments className="comment-icon" />
                        Customer Reviews & Comments ({comments.length})
                    </h3>
                    <button
                        className="add-comment-btn"
                        onClick={() => setIsFormOpen(!isFormOpen)}
                    >
                        <FaPlus />
                        {isFormOpen ? 'Cancel' : 'Write a Review'}
                    </button>
                </div>

                {/* Comment Form */}
                {isFormOpen && (
                    <div className="comment-form-container">
                        <form className="comment-form" onSubmit={handleSubmit}>
                            <h4 className="form-title">Share Your Experience</h4>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="name">Your Name *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={newComment.name}
                                        onChange={handleInputChange}
                                        placeholder="Enter your full name"
                                        required
                                        maxLength={50}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Email Address *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={newComment.email}
                                        onChange={handleInputChange}
                                        placeholder="Enter your email"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Your Rating *</label>
                                <div className="rating-selector">
                                    {renderStars(newComment.rating, true, handleRatingChange)}
                                    <span className="rating-text">
                                        {newComment.rating} out of 5 stars
                                    </span>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="comment">Your Review *</label>
                                <textarea
                                    id="comment"
                                    name="comment"
                                    value={newComment.comment}
                                    onChange={handleInputChange}
                                    placeholder="Share your experience with our product/service (minimum 10 characters)"
                                    rows="5"
                                    required
                                    maxLength={500}
                                />
                                <div className="character-count">
                                    {newComment.comment.length}/500 characters
                                </div>
                            </div>

                            <div className="form-actions">
                                <button
                                    type="button"
                                    className="btn-cancel"
                                    onClick={() => setIsFormOpen(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="btn-submit"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <FaSpinner className="spinner" />
                                            Submitting...
                                        </>
                                    ) : (
                                        <>
                                            <FaPaperPlane />
                                            Submit Review
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Comments List */}
                <div className="comments-list">
                    {comments.length === 0 ? (
                        <div className="no-comments">
                            <div className="no-comments-icon">💬</div>
                            <p>No reviews yet. Be the first to share your experience!</p>
                        </div>
                    ) : (
                        comments.map((comment) => (
                            <div key={comment.id} className="comment-card">
                                <div className="comment-card-header">
                                    <div className="user-info">
                                        <div className="user-avatar">
                                            <FaUser />
                                        </div>
                                        <div className="user-details">
                                            <h5 className="user-name">{comment.name}</h5>
                                            <div className="comment-rating">
                                                {renderStars(comment.rating)}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="comment-meta">
                                        <span className="comment-date">{comment.date}</span>
                                        <span className="comment-time">{comment.time}</span>
                                        <button
                                            className="delete-btn"
                                            onClick={() => deleteComment(comment.id)}
                                            title="Delete comment"
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                </div>
                                <div className="comment-content">
                                    <p>{comment.comment}</p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default CommentSection;