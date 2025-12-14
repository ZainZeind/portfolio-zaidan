import React from 'react';

export default function Footer() {
    return (
        <footer>
            <div className="section-footer position-relative pt-60 pb-60 bg-secondary-1">
                <div className="container position-relative z-1">
                    <div className="text-center">
                        <a className="d-flex main-logo align-items-center d-inline-flex" href="index.html">
                            <img src="assets/imgs/footer-1/logo.svg" alt="infinia" />
                            <span className="fs-4 ms-2 text-white-keep">zeindvisual</span>
                        </a>
                        <div className="navigation d-none d-md-flex align-items-center justify-content-center flex-wrap gap-4 my-4">
                            <a href="#" className="fs-5">
                                Home
                            </a>
                            <a href="#services" className="fs-5">
                                Services
                            </a>
                            <a href="#work" className="fs-5">
                                Portfolio
                            </a>
                            <a href="#contact" className="fs-5">
                                Contact
                            </a>
                        </div>
                    </div>
                    <div className="row text-center py-4">
                        <span className="fs-6 text-white-keep">© 2025 All Rights Reserved by <span><a href="#" className="text-primary">zeindvisual</a></span></span>
                    </div>
                </div>
                <div className="position-absolute top-0 start-0 w-100 h-100 z-0" style={{ backgroundImage: 'url(assets/imgs/footer-1/background.png)' }}></div>
            </div>
        </footer>
    )
}
