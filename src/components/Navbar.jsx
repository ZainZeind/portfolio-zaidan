import React from 'react';
import { profileData } from '../data/portfolioData';

export default function Navbar() {
    return (
        <header>
            <nav className="navbar navbar-expand-lg navbar-light w-100 flex-nowrap z-999 p-0">
                <a href="#" className="navbar-menu p-4 text-center square-100 menu-tigger icon_80 icon-shape d-none d-md-flex" data-bs-target=".offCanvas__info" aria-controls="offCanvas__info">
                    <i className="ri-menu-2-line"></i>
                </a>
                <div className="container py-3 px-0">
                    <a className="navbar-brand d-flex main-logo align-items-center ms-lg-0 ms-md-5 ms-3" href="#">
                        <img src="assets/imgs/template/favicon.svg" alt="infinia" />
                        <span className="fs-4 ms-2">zeindvisual</span>
                    </a>
                    <div className="d-none d-lg-flex">
                        <div className="collapse navbar-collapse" id="navbarSupportedContent">
                            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                <li className="nav-item">
                                    <a className="nav-link active" href="#">Home</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="#services">Services</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="#work">Portfolio</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="#contact">Contact</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="navbar-social d-flex align-items-center pe-5 pe-lg-0 me-5 me-lg-0">
                        <div className="burger-icon burger-icon-white border rounded-3">
                            <span className="burger-icon-top"></span>
                            <span className="burger-icon-mid"></span>
                            <span className="burger-icon-bottom"></span>
                        </div>
                    </div>
                </div>
            </nav>
            {/* OffCanvas Menu */}
            <div className="offCanvas__info">
                <div className="offCanvas__close-icon menu-close">
                    <button><i className="ri-close-line"></i></button>
                </div>
                <div className="offCanvas__logo mb-5">
                    <h3 className="mb-0">Get in touch</h3>
                </div>
                <div className="offCanvas__side-info mb-30">
                    <div className="contact-list mb-30">
                        <p className="fs-6 fw-medium text-200 mb-5">I am always excited to take on new projects and collaborate with innovative minds.</p>
                        <div className="mb-3">
                            <span className="text-400 fs-5">Phone Number</span>
                            <p className="mb-0">{profileData.phone}</p>
                        </div>
                        <div className="mb-3">
                            <span className="text-400 fs-5">Email</span>
                            <p className="mb-0">{profileData.email}</p>
                        </div>
                        <div className="mb-3">
                            <span className="text-400 fs-5">Address</span>
                            <p className="mb-0">{profileData.location}</p>
                        </div>
                    </div>
                    <div className="contact-list">
                        <p className="text-400 fs-5 mb-2">Social</p>
                        <div className="d-md-flex d-none gap-3">
                            <a href={profileData.social.facebook || "#"}><i className="ri-facebook-circle-fill fs-18"></i></a>
                            <a href={profileData.social.github}><i className="ri-github-fill fs-18"></i></a>
                            <a href={profileData.social.linkedin}><i className="ri-linkedin-fill fs-18"></i></a>
                            <a href={profileData.social.instagram}><i className="ri-instagram-fill fs-18"></i></a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="offCanvas__overly"></div>
            <div className="mobile-header-active mobile-header-wrapper-style perfect-scrollbar button-bg-2">
                <div className="mobile-header-wrapper-inner">
                    <div className="mobile-header-logo">
                        <a className="d-flex main-logo align-items-center d-inline-flex" href="#">
                            <img src="assets/imgs/footer-1/logo.svg" alt="infinia" />
                            <span className="fs-4 ms-2 text-dark">zeindvisual</span>
                        </a>
                        <div className="burger-icon burger-icon-white border rounded-3">
                            <span className="burger-icon-top"></span>
                            <span className="burger-icon-mid"></span>
                            <span className="burger-icon-bottom"></span>
                        </div>
                    </div>
                    <div className="mobile-header-content-area">
                        <div className="perfect-scroll">
                            <div className="mobile-menu-wrap mobile-header-border">
                                <nav>
                                    <ul className="mobile-menu font-heading ps-0">
                                        <li className="nav-item"><a className="nav-link active" href="#">Home</a></li>
                                        <li className="nav-item"><a className="nav-link" href="#services">Services</a></li>
                                        <li className="nav-item"><a className="nav-link" href="#work">Portfolio</a></li>
                                        <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}
