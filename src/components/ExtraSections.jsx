import React from 'react';

export function Brands() {
    return (
        <section className="section-brands-1 section-padding">
            <div className="container">
                <div className="text-center">
                    <h2>Trusted by industry leaders</h2>
                    <p className="text-300">
                        I have collaborated with many large corporations, companies, and agencies around
                        <br />
                        the world in many fields of design and consulting
                    </p>
                </div>
            </div>
            <div className="container-fluid">
                <div className="carouselTicker carouselTicker-right mt-5 position-relative z-1">
                    <ul className="carouselTicker__list">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => (
                            <li className="carouselTicker__item" key={item}>
                                <img src={`assets/imgs/brands/brands-1/logo-${item}.png`} alt="brand" />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    )
}

export function Testimonials() {
    return (
        <section className="section-testimonials-1 position-relative pt-120 pb-120 bg-900 overflow-hidden">
            <div className="container">
                <div className="row">
                    <div className="col-lg-8">
                        <h3 className="ds-3 mt-3 mb-3 text-primary">Client's Testimonials</h3>
                        <span className="fs-5 fw-medium text-200">
                            I believe that working hard and trying to learn every day will make me
                            <br />
                            improve in satisfying my customers.
                        </span>
                        <div className="row mt-8">
                            <div className="swiper slider-2 pt-2 pb-3">
                                <div className="swiper-wrapper">
                                    <div className="swiper-slide">
                                        <div className="bg-white card-testimonial-1 p-lg-7 p-md-5 mx-3 mx-md-0 p-4 border-2 rounded-4 position-relative">
                                            <div className="mb-6 logo">
                                                <img className="" src="assets/imgs/testimonials/testimonials-1/logo-1.png" alt="logo" />
                                            </div>
                                            <div className="d-flex mb-5">
                                                {[1, 2, 3, 4].map(i => <i key={i} className="ri-star-fill fs-7 text-primary"></i>)}
                                                <i className="ri-star-fill fs-7 text-500 "></i>
                                            </div>
                                            <h6 className="mb-7">“Working with William was an absolute pleasure. His attention to detail and user-focused design approach significantly improved our product's usability”</h6>
                                            <a href="#" className="d-flex align-items-center">
                                                <img className="icon_65 avatar" src="assets/imgs/testimonials/testimonials-1/avatar-1.png" alt="infinia" />
                                                <h6 className="ms-2 mb-0">John Doe <span className="fs-6 fw-regular"> - Head of Legal and Compliance, Tech Innovators</span></h6>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="swiper-pagination"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="shape-1 position-absolute bottom-0 start-50 z-1 ms-10 ps-10 d-none d-md-block">
                <img className="position-relative z-1" src="assets/imgs/testimonials/testimonials-1/man.png" alt="man" />
                <div className="position-absolute top-50 start-50 translate-middle z-0 mt-5">
                    <img className="ribbonRotate" src="assets/imgs/testimonials/testimonials-1/decorate.png" alt="" />
                </div>
            </div>
        </section>
    )
}

export function Blog() {
    return (
        <section className="section-blog-1 position-relative pt-120 pb-120">
            <div className="container">
                <div className="row align-items-end">
                    <div className="col-lg-7 me-auto">
                        <h3 className="ds-3 mt-3 mb-3 text-primary">Recent blog</h3>
                        <span className="fs-5 fw-medium text-200"> Explore the insights and trends shaping our industry </span>
                    </div>
                    <div className="col-lg-auto">
                        <a href="#" className="btn btn-gradient mt-lg-0 mt-5 ms-lg-auto">
                            View more
                            <i className="ri-arrow-right-up-line"></i>
                        </a>
                    </div>
                </div>
                <div className="row mt-8">
                    {/* Blog Items */}
                    {[1, 2, 3].map(item => (
                        <div className="col-lg-4" key={item}>
                            <div className="blog-card rounded-4 mb-lg-3 mb-md-5 mb-3">
                                <div className="blog-card__image position-relative">
                                    <div className="zoom-img rounded-3 overflow-hidden">
                                        <img className="w-100" src={`assets/imgs/blog/blog-1/img-${item}.png`} alt="" />
                                        <a className="position-absolute bottom-0 start-0 m-3 text-white-keep btn btn-gradient fw-medium rounded-3 px-3 py-2" href="#">App Design</a>
                                        <a href="#" className="blog-card__link position-absolute top-50 start-50 translate-middle icon-md icon-shape bg-linear-1 rounded-circle">
                                            <i className="ri-arrow-right-up-line text-dark"></i>
                                        </a>
                                    </div>
                                </div>
                                <div className="blog-card__content position-relative text-center mt-4">
                                    <span className="blog-card__date fs-7">March 28, 2023 • 3 min read</span>
                                    <h5 className="blog-card__title">UI/UX Trends in 2024</h5>
                                    <p className="blog-card__description fs-6">Stay ahead of the curve with these emerging trends in UI/UX design.</p>
                                    <a href="#" className="link-overlay position-absolute top-0 start-0 w-100 h-100"></a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
