import React, { useState, useEffect, useRef } from "react";
import { FaUser } from "react-icons/fa";
import { IoIosAddCircle } from "react-icons/io";
import { useNavigate, useLocation } from "react-router-dom";

// Import your logo - make sure to add the logo.jpg to your project
import logo from '../assets/logo.jpg';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);
    const [openSubDropdown, setOpenSubDropdown] = useState(null);
    const [isScrolled, setIsScrolled] = useState(false);
    const [screenSize, setScreenSize] = useState('desktop');

    const navRef = useRef(null);
    const navigate = useNavigate();
    const location = useLocation();

    // Detect screen size for dynamic theming
    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            if (width <= 768) {
                setScreenSize('mobile');
            } else if (width <= 1024) {
                setScreenSize('tablet');
            } else {
                setScreenSize('desktop');
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menus when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (navRef.current && !navRef.current.contains(e.target)) {
                closeAllMenus();
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Close menus on escape key
    useEffect(() => {
        const handleEscapeKey = (e) => {
            if (e.key === 'Escape') {
                closeAllMenus();
            }
        };
        document.addEventListener('keydown', handleEscapeKey);
        return () => document.removeEventListener('keydown', handleEscapeKey);
    }, []);

    // Manage body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        // Cleanup on unmount
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMobileMenuOpen]);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen((prev) => !prev);
        setOpenDropdown(null);
        setOpenSubDropdown(null);
    };

    const toggleDropdown = (menuKey, e) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        setOpenDropdown((prev) => (prev === menuKey ? null : menuKey));
        setOpenSubDropdown(null);
    };

    const toggleSubDropdown = (subKey, e) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        setOpenSubDropdown((prev) => (prev === subKey ? null : subKey));
    };

    const closeAllMenus = () => {
        setIsMobileMenuOpen(false);
        setOpenDropdown(null);
        setOpenSubDropdown(null);
    };

    // Handle navigation
    const handleNavigation = (path, e) => {
        if (e) {
            e.preventDefault();
        }
        closeAllMenus();

        if (path.startsWith('#')) {
            const element = document.querySelector(path);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        } else if (path.startsWith('http')) {
            window.open(path, '_blank', 'noopener noreferrer');
        } else {
            navigate(path);
        }
    };

    // Navigation items data
    const navigationItems = {
        samosas: [
            { name: 'Aaloo Samosa', href: '#aaloo-samosa' },
            { name: 'Behari Samosa', href: '#behari-samosa' },
            { name: 'Chicken Samosa', href: '#chicken-samosa' },
            { name: 'Chicken Tikka Samosa', href: '#chicken-tikka-samosa' },
            { name: 'Vegetable Cheese Samosa', href: '#vegetable-cheese-samosa' },
            { name: 'Beef Samosa', href: '#beef-samosa' }
        ],
        rolls: [
            { name: 'Vegetable Cheese Roll', href: '#vegetable-cheese-roll' },
            { name: 'Chicken Vegetable Roll', href: '#chicken-vegetable-roll' },
            { name: 'Chicken Flying Saucer Roll', href: '#chicken-flying-saucer-roll' },
            { name: 'Chicken Tikka Roll', href: '#chicken-tikka-roll' }
        ],
        kabab: [
            { name: 'Chicken Seekh Kabab', href: '#chicken-seekh-kabab' },
            { name: 'Beef Seekh Kabab', href: '#beef-seekh-kabab' },
            { name: 'Reshmi Kabab', href: '#reshmi-kabab' },
            { name: 'Chapli Kabab', href: '#chapli-kabab' }
        ],
        otherProducts: [
            { name: 'Chicken Vegetable Cutlet', href: '#chicken-vegetable-cutlet' },
            { name: 'Chicken Kofta', href: '#chicken-kofta' },
            { name: 'Beef Kofta', href: '#beef-kofta' },
            { name: 'Roll Patti', href: '#roll-patti' },
            { name: 'Samosa Patti', href: '#samosa-patti' },
            { name: 'Bhallay', href: '#bhallay' }
        ]
    };

    // Hide Navbar on Login page
    if (location.pathname === "/login") {
        return null;
    }

    // Check if current page is active
    const isActiveLink = (path) => {
        if (path === '/' && location.pathname === '/') return true;
        if (path !== '/' && location.pathname.startsWith(path)) return true;
        return false;
    };

    return (
        <header
            className={`navbar ${isScrolled ? 'navbar--scrolled' : ''} navbar--${screenSize} ${isMobileMenuOpen ? 'navbar--menu-open' : ''} ${openDropdown ? 'navbar--dropdown-open' : ''}`}
            ref={navRef}
            role="banner"
        >
            {/* Logo & Brand Name */}
            <div className="navbar__brand" onClick={() => handleNavigation('/')}>
                <div className="navbar__logo">
                    <img
                        src={logo}
                        alt="Pakeeza Frozen Food Logo"
                        className="navbar__logo-img"
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentNode.innerHTML = '<div class="navbar__logo-fallback">PF</div>';
                        }}
                    />
                </div>
                <div className="navbar__band-name">
                    <span className="navbar__band-name-pakeeza">PAKEEZA</span>
                    <span className="navbar__band-name-frozen"> FROZEN</span>
                </div>
            </div>

            {/* Hamburger Icon for Mobile */}
            <button
                className={`navbar__toggle ${isMobileMenuOpen ? "is-active" : ""}`}
                onClick={toggleMobileMenu}
                aria-label="Toggle navigation menu"
                aria-expanded={isMobileMenuOpen}
                aria-controls="navbar-menu"
                type="button"
            >
                <span className="navbar__toggle-bar" />
                <span className="navbar__toggle-bar" />
                <span className="navbar__toggle-bar" />
            </button>

            {/* Navigation Links */}
            <nav
                id="navbar-menu"
                className={`navbar__menu ${isMobileMenuOpen ? "navbar__menu--open" : ""}`}
                role="navigation"
                aria-label="Main navigation"
            >
                <ul className="navbar__list">
                    {/* Home Link */}
                    <li className="navbar__item">
                        <a
                            href="/"
                            className={`navbar__link ${isActiveLink('/') ? 'active' : ''}`}
                            onClick={(e) => handleNavigation('/', e)}
                        >
                            Home
                        </a>
                    </li>

                    {/* About Link */}
                    <li className="navbar__item">
                        <a
                            href="#about"
                            className="navbar__link"
                            onClick={(e) => handleNavigation('#about', e)}
                        >
                            About
                        </a>
                    </li>

                    {/* Products Dropdown */}
                    <li className={`navbar__item navbar__item--dropdown ${openDropdown === "products" ? "is-open" : ""}`}>
                        <button
                            className="navbar__link navbar__link--button"
                            onClick={(e) => toggleDropdown("products", e)}
                            aria-haspopup="true"
                            aria-expanded={openDropdown === "products"}
                            aria-controls="products-dropdown"
                            type="button"
                        >
                            Products
                            <span className="navbar__caret" aria-hidden="true" />
                        </button>

                        <ul id="products-dropdown" className="navbar__dropdown" role="menu">
                            {/* Samosas Sub-dropdown */}
                            <li className={`navbar__dropdown-item ${openSubDropdown === "samosas" ? "is-open" : ""}`} role="none">
                                <button
                                    className="navbar__dropdown-link navbar__dropdown-link--button"
                                    onClick={(e) => toggleSubDropdown("samosas", e)}
                                    aria-haspopup="true"
                                    aria-expanded={openSubDropdown === "samosas"}
                                    aria-controls="samosas-submenu"
                                    type="button"
                                    role="menuitem"
                                >
                                    Samosas
                                    <span className="navbar__caret navbar__caret--right" aria-hidden="true" />
                                </button>
                                <ul id="samosas-submenu" className="navbar__sub-dropdown" role="menu">
                                    {navigationItems.samosas.map((item, index) => (
                                        <li key={index} role="none">
                                            <a
                                                href={item.href}
                                                className="navbar__sub-dropdown-link"
                                                onClick={(e) => handleNavigation(item.href, e)}
                                                role="menuitem"
                                            >
                                                {item.name}
                                            </a>
                                        </li>
                                    ))}
                                    <li className="navbar__sub-dropdown-view-all" role="none">
                                        <a
                                            href="/samosas"
                                            className="navbar__sub-dropdown-link navbar__sub-dropdown-link--view-all navbar__sub-dropdown-link--samosas"
                                            onClick={(e) => handleNavigation('/samosas', e)}
                                            role="menuitem"
                                        >
                                            View All Samosas
                                        </a>
                                    </li>
                                </ul>
                            </li>

                            {/* Rolls Sub-dropdown */}
                            <li className={`navbar__dropdown-item ${openSubDropdown === "rolls" ? "is-open" : ""}`} role="none">
                                <button
                                    className="navbar__dropdown-link navbar__dropdown-link--button"
                                    onClick={(e) => toggleSubDropdown("rolls", e)}
                                    aria-haspopup="true"
                                    aria-expanded={openSubDropdown === "rolls"}
                                    aria-controls="rolls-submenu"
                                    type="button"
                                    role="menuitem"
                                >
                                    Rolls
                                    <span className="navbar__caret navbar__caret--right" aria-hidden="true" />
                                </button>
                                <ul id="rolls-submenu" className="navbar__sub-dropdown" role="menu">
                                    {navigationItems.rolls.map((item, index) => (
                                        <li key={index} role="none">
                                            <a
                                                href={item.href}
                                                className="navbar__sub-dropdown-link"
                                                onClick={(e) => handleNavigation(item.href, e)}
                                                role="menuitem"
                                            >
                                                {item.name}
                                            </a>
                                        </li>
                                    ))}
                                    <li className="navbar__sub-dropdown-view-all" role="none">
                                        <a
                                            href="/rolls"
                                            className="navbar__sub-dropdown-link navbar__sub-dropdown-link--view-all navbar__sub-dropdown-link--rolls"
                                            onClick={(e) => handleNavigation('/rolls', e)}
                                            role="menuitem"
                                        >
                                            View All Rolls
                                        </a>
                                    </li>
                                </ul>
                            </li>

                            {/* Kabab Sub-dropdown */}
                            <li className={`navbar__dropdown-item ${openSubDropdown === "kabab" ? "is-open" : ""}`} role="none">
                                <button
                                    className="navbar__dropdown-link navbar__dropdown-link--button"
                                    onClick={(e) => toggleSubDropdown("kabab", e)}
                                    aria-haspopup="true"
                                    aria-expanded={openSubDropdown === "kabab"}
                                    aria-controls="kabab-submenu"
                                    type="button"
                                    role="menuitem"
                                >
                                    Kabab
                                    <span className="navbar__caret navbar__caret--right" aria-hidden="true" />
                                </button>
                                <ul id="kabab-submenu" className="navbar__sub-dropdown" role="menu">
                                    {navigationItems.kabab.map((item, index) => (
                                        <li key={index} role="none">
                                            <a
                                                href={item.href}
                                                className="navbar__sub-dropdown-link"
                                                onClick={(e) => handleNavigation(item.href, e)}
                                                role="menuitem"
                                            >
                                                {item.name}
                                            </a>
                                        </li>
                                    ))}
                                    <li className="navbar__sub-dropdown-view-all" role="none">
                                        <a
                                            href="/kabab"
                                            className="navbar__sub-dropdown-link navbar__sub-dropdown-link--view-all navbar__sub-dropdown-link--kabab"
                                            onClick={(e) => handleNavigation('/kabab', e)}
                                            role="menuitem"
                                        >
                                            View All Kabab
                                        </a>
                                    </li>
                                </ul>
                            </li>

                            {/* Other Products Sub-dropdown */}
                            <li className={`navbar__dropdown-item ${openSubDropdown === "other-products" ? "is-open" : ""}`} role="none">
                                <button
                                    className="navbar__dropdown-link navbar__dropdown-link--button"
                                    onClick={(e) => toggleSubDropdown("other-products", e)}
                                    aria-haspopup="true"
                                    aria-expanded={openSubDropdown === "other-products"}
                                    aria-controls="other-products-submenu"
                                    type="button"
                                    role="menuitem"
                                >
                                    Other Products
                                    <span className="navbar__caret navbar__caret--right" aria-hidden="true" />
                                </button>
                                <ul id="other-products-submenu" className="navbar__sub-dropdown" role="menu">
                                    {navigationItems.otherProducts.map((item, index) => (
                                        <li key={index} role="none">
                                            <a
                                                href={item.href}
                                                className="navbar__sub-dropdown-link"
                                                onClick={(e) => handleNavigation(item.href, e)}
                                                role="menuitem"
                                            >
                                                {item.name}
                                            </a>
                                        </li>
                                    ))}
                                    <li className="navbar__sub-dropdown-view-all" role="none">
                                        <a
                                            href="/other-products"
                                            className="navbar__sub-dropdown-link navbar__sub-dropdown-link--view-all navbar__sub-dropdown-link--others"
                                            onClick={(e) => handleNavigation('/other-products', e)}
                                            role="menuitem"
                                        >
                                            View All Other Products
                                        </a>
                                    </li>
                                </ul>
                            </li>

                            {/* Lists - Direct Link */}
                            <li className="navbar__dropdown-item" role="none">
                                <a
                                    href="/lists"
                                    className="navbar__dropdown-link"
                                    onClick={(e) => handleNavigation('/lists', e)}
                                    role="menuitem"
                                >
                                    Lists
                                </a>
                            </li>
                        </ul>
                    </li>

                    {/* Contact Link */}
                    <li className="navbar__item">
                        <a
                            href="#contact"
                            className="navbar__link"
                            onClick={(e) => handleNavigation('#contact', e)}
                        >
                            Contact
                        </a>
                    </li>

                    {/* Login Button */}
                    <li className="navbar__item navbar__item--login">
                        <a
                            href="/login"
                            className={`navbar__link navbar__link--login ${isActiveLink('/login') ? 'active' : ''}`}
                            onClick={(e) => handleNavigation('/login', e)}
                            aria-label="User login"
                        >
                            <FaUser className="navbar__login-icon" aria-hidden="true" />
                            <span>Login</span>
                        </a>
                    </li>

                    {/* Categories Button */}
                    <li className="navbar__item navbar__item--login">
                        <a
                            href="/categories"
                            className={`navbar__link navbar__link--login navbar__link--categories ${isActiveLink('/categories') ? 'active' : ''}`}
                            onClick={(e) => handleNavigation('/categories', e)}
                            aria-label="View categories"
                        >
                            <IoIosAddCircle className="navbar__login-icon" aria-hidden="true" />
                            <span>Categories</span>
                        </a>
                    </li>
                </ul>
            </nav>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="navbar__overlay"
                    onClick={closeAllMenus}
                    aria-hidden="true"
                />
            )}
        </header>
    );
};

export default Navbar;