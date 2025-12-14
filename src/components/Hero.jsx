import React from 'react';
import { profileData, statsData } from '../data/portfolioData';

export default function Hero() {
    return (
        <>
            <section className="section-hero-1 position-relative pt-200 pb-120 overflow-hidden">
                <div className="container position-relative z-3">
                    <div className="row">
                        <div className="col-lg-6 col-md-12">
                            <span className="text-dark fs-5 fw-medium">👋 Hello, I'm</span>
                            <h1 className="ds-2 mb-3">Muhammad <span className="text-primary">Zain Zaidan</span></h1>
                            <p className="text-300 mb-6">I help individuals and brands achieve their goals by designing user-focused digital products and interactive experiences.</p>
                            <a href="/assets/cv-zain-2025.pdf" download className="btn btn-gradient me-2" data-wow-delay=".5s">
                                Download CV
                                <i className="ri-download-line ms-2"></i>
                            </a>
                            <a href="#contact" className="btn btn-outline-secondary d-inline-flex align-items-center">
                                <span>Hire me</span>
                                <i className="ri-arrow-right-line ms-2"></i>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="shape-1 position-absolute bottom-0 start-50 z-1 ms-10 d-none d-md-block">
                    <img className="position-relative z-1 filter-gray" src={profileData.image} alt={profileData.name} style={{ transform: 'scale(1.25)', transformOrigin: 'bottom' }} />
                    <div className="position-absolute top-50 start-0 translate-middle z-0 mt-8 ms-10 ps-8">
                        <img className="ribbonRotate" src="assets/imgs/hero/hero-1/decorate.png" alt="" />
                    </div>
                </div>
                <div className="position-absolute top-0 start-0 w-100 h-100 filter-invert" style={{ backgroundImage: 'url(assets/imgs/hero/hero-1/background.png)' }}></div>
            </section>

            <div className="section-static-1 position-relative overflow-hidden z-0 py-8 bg-900">
                <div className="container">
                    <div className="inner">
                        <div className="row align-items-center justify-content-between">
                            {statsData.map((stat, index) => (
                                <div className="col-lg-auto col-md-6" key={index}>
                                    <div className="counter-item-cover counter-item">
                                        <div className="content text-center mx-auto d-flex align-items-center">
                                            <span className="ds-3 count text-primary fw-medium my-0">{stat.value}</span>
                                            <div className="text-start ms-2">
                                                <p className="fs-5 mb-0 text-300">{stat.label}</p>
                                                <p className="fs-5 mb-0 fw-bold">{stat.sublabel}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
