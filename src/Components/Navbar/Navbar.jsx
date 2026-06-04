import React, { useState, useEffect } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'

const Navbar = () => {
    const [sticky, setSticky] = useState(false);
    const [mobileActive, setMobileActive] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setSticky(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const toggleMobileMenu = () => {
        setMobileActive(!mobileActive);
    };

    return (
        <nav className={`navbar ${sticky ? 'sticky-nav' : ''} ${mobileActive ? 'mobile-open' : ''}`}>
            <div className="nav-container container">
                <a href="#home" className="logo-link">
                    <img src={logo} alt="Nila Innovation" className="logo"/>
                </a>
                
                <ul className={`nav-menu ${mobileActive ? 'active' : ''}`}>
                    <li><a href="#home" onClick={() => setMobileActive(false)}>Home</a></li>
                    <li><a href="#projects" onClick={() => setMobileActive(false)}>Projects</a></li>
                    <li><a href="#services" onClick={() => setMobileActive(false)}>Services</a></li>
                    <li><a href="#about" onClick={() => setMobileActive(false)}>About Us</a></li>
                    <li>
                        <a href="#contact" className="nav-btn-link" onClick={() => setMobileActive(false)}>
                            <button className="btn nav-contact-btn">Contact Us</button>
                        </a>
                    </li>
                </ul>

                <button className="menu-toggle" onClick={toggleMobileMenu} aria-label="Toggle Navigation">
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </button>
            </div>
        </nav>
    )
}

export default Navbar
