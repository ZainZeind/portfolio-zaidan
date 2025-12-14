import React from 'react';
import { servicesData } from '../data/portfolioData';

export default function Services() {
    return (
        <section className="section-service-1 pt-120 pb-120" id="services">
            <div className="container">
                <div className="row align-items-end">
                    <div className="col-lg-7 me-auto">
                        <h3 className="ds-3 mt-3 mb-3 text-primary">My Services</h3>
                        <span className="fs-5 fw-medium text-200">
                            A list of professional services I offer to help bring<br />
                            your digital ideas to life.
                        </span>
                    </div>
                    <div className="col-lg-auto">
                        <a href="#contact" className="btn btn-gradient mt-lg-0 mt-5 ms-lg-auto">
                            Get a Quote
                            <i className="ri-arrow-right-up-line"></i>
                        </a>
                    </div>
                </div>
                <div className="row mt-6 justify-content-between">
                    {servicesData.map((service) => (
                        <div className="col-12" key={service.id}>
                            <div className="single-service-card-1 tg-img-reveal-item w-100 border-top border-900 p-3" data-fx="1" data-img={service.image} data-video={service.video}>
                                <div className="service-card-details d-lg-flex align-items-center">
                                    <h3 className="service-card-title w-lg-50 w-100 mb-0">
                                        <a href={service.link || "#"} target="_blank" rel="noopener noreferrer">
                                            <span className="service-number text-300">{service.id.toString().padStart(2, '0')}.</span>
                                            {service.title}
                                        </a>
                                    </h3>
                                    <a href={service.link || "#"} target="_blank" rel="noopener noreferrer" className="d-md-flex d-block ps-lg-10 align-items-center justify-content-end w-100">
                                        <p className="service-card-text my-3">
                                            {service.description}
                                        </p>
                                        <div className="service-card-icon icon-shape ms-auto icon-md rounded-circle border">
                                            <i className="ri-arrow-right-up-line"></i>
                                        </div>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
