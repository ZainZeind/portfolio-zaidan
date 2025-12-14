
import React from 'react';
import { profileData } from '../data/portfolioData';

export default function Contact() {
    return (
        <section id="contact" className="section-contact-1 bg-900 position-relative pt-150 pb-lg-250 pb-150 overflow-hidden">
            <div className="container position-relative z-1">
                <div className="text-center mb-7">
                    <h3 className="ds-3 mt-3 mb-3 text-primary">Get in touch</h3>
                    <span className="fs-5 fw-medium text-200">
                        I am always excited to take on new projects<br />
                        and collaborate with innovative minds.
                    </span>
                </div>
                <div className="row justify-content-center gap-lg-0 gap-4">
                    <div className="col-lg-4 col-md-6 col-12 d-flex justify-content-center">
                        <div className="contact-item d-flex align-items-center">
                            <div className="bg-white icon-flip position-relative icon-shape icon-xxl border-linear-2 border-2 rounded-4">
                                <i className="ri-phone-fill text-primary fs-26"></i>
                            </div>
                            <div className="ps-3">
                                <span className="text-400 fs-5">Phone Number</span>
                                <p className="mb-0">{profileData.phone}</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 d-flex justify-content-center">
                        <div className="contact-item d-flex align-items-center">
                            <div className="bg-white icon-flip position-relative icon-shape icon-xxl border-linear-2 border-2 rounded-4">
                                <i className="ri-mail-fill text-primary fs-26"></i>
                            </div>
                            <div className="ps-3">
                                <span className="text-400 fs-5">Email</span>
                                <p className="mb-0">{profileData.email}</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 d-flex justify-content-center">
                        <div className="contact-item d-flex align-items-center">
                            <div className="bg-white icon-flip position-relative icon-shape icon-xxl border-linear-2 border-2 rounded-4">
                                <i className="ri-map-pin-fill text-primary fs-26"></i>
                            </div>
                            <div className="ps-3">
                                <span className="text-400 fs-5">Address</span>
                                <p className="mb-0">{profileData.location}</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row mt-8">
                    <div className="col-lg-7 offset-lg-1 ps-lg-0 pt-5 pt-lg-0">
                        <div className="position-relative">
                            <div className="position-relative z-2">
                                <h3>Leave a messge</h3>
                                <form action="#">
                                    <div className="row mt-3">
                                        <div className="col-md-6 ">
                                            <label className="mb-1 mt-3 text-dark" htmlFor="name">Your name <span className="text-primary">*</span></label>
                                            <input type="text" className="form-control border rounded-3" id="name" name="name" placeholder="John Doe" aria-label="username" />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="mb-1 mt-3 text-dark" htmlFor="email">Email address <span className="text-primary">*</span></label>
                                            <input type="text" className="form-control border rounded-3" id="email" name="email" placeholder="contact@email.com" aria-label="email" />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="mb-1 mt-3 text-dark" htmlFor="phone">Your phone <span className="text-primary">*</span></label>
                                            <input type="text" className="form-control border rounded-3" id="phone" name="phone" placeholder="+62 123 456 789" aria-label="phone" />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="mb-1 mt-3 text-dark" htmlFor="subject">Subject <span className="text-primary">*</span></label>
                                            <input type="text" className="form-control border rounded-3" id="subject" name="subject" placeholder="I want to contact for...." aria-label="subject" />
                                        </div>
                                        <div className="col-12">
                                            <label className="mb-1 mt-3 text-dark" htmlFor="message">Message <span className="text-primary">*</span></label>
                                            <textarea className="form-control border rounded-3 pb-10" id="message" name="message" placeholder="Your message here...." aria-label="With textarea"></textarea>
                                        </div>
                                        <div className="col-12">
                                            <button type="submit" className="btn btn-gradient mt-3">
                                                Send Message
                                                <i className="ri-arrow-right-up-line"></i>
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                            <div className="z-0 bg-primary-dark rectangle-bg z-1 rounded-3"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="scroll-move-right position-absolute bottom-0 start-50 translate-middle-x bg-900 overflow-hidden">
                <div className="wow img-custom-anim-top">
                    <h3 className="stroke fs-280 text-lowercase text-900 mb-0 lh-1">zeindvisual</h3>
                </div>
            </div>
        </section>
    )
}
