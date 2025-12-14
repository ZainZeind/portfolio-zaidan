import React from 'react';
import { skillsData, experienceData } from '../data/portfolioData';

export default function Skills() {
    return (
        <>
            <section id="resume" className="section-resume-1 position-relative pt-150 overflow-hidden" data-background="assets/imgs/projects/projects-1/background.png" style={{ backgroundImage: 'url(assets/imgs/projects/projects-1/background.png)' }}>
                <div className="container">
                    <div className="row align-items-end">
                        <div className="col-lg-7 me-auto">
                            <h3 className="ds-3 mt-3 mb-3 text-primary">My Resume</h3>
                            <span className="fs-5 fw-medium text-200">
                                I believe that working hard and willing to learn every day<br />
                                will improve the quality of my services.
                            </span>
                        </div>
                        <div className="col-lg-auto">
                            <a href="#contact" className="btn btn-gradient mt-lg-0 mt-5 ms-lg-auto">
                                Get in touch
                                <i className="ri-arrow-right-up-line"></i>
                            </a>
                        </div>
                    </div>
                    <div className="row mt-6">
                        <div className="col-lg-6 col-12">
                            <div className="resume-card p-lg-6 p-4 mb-lg-0 mb-6">
                                <div className="resume-card-header d-flex align-items-end">
                                    <img className="border-linear-1 border-3 pb-2 pe-2" src="assets/imgs/resume/resume-1/icon-2.svg" alt="" />
                                    <h3 className="fw-semibold mb-0 border-bottom border-600 border-3 pb-2 w-100">Organizational Experience</h3>
                                </div>
                                <div className="resume-card-body">
                                    {experienceData.slice(0, Math.ceil(experienceData.length / 2)).map((exp, index) => (
                                        <div className="resume-card-item px-4 py-3 mt-5" key={index}>
                                            <p className="fw-extra-bold text-linear-1 mb-2">{exp.year}</p>
                                            <h5 className="">{exp.title}</h5>
                                            <p className="text-300 mb-0">{exp.company}</p>
                                            <p className="text-300 mb-0 mt-2 small">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-12">
                            <div className="resume-card p-lg-6 p-4 h-100">
                                <div className="resume-card-header d-flex align-items-end">
                                    <img className="border-linear-1 border-3 pb-2 pe-2" src="assets/imgs/resume/resume-1/icon-2.svg" alt="" />
                                    <h3 className="fw-semibold mb-0 border-bottom border-600 border-3 pb-2 w-100">Other Experience</h3>
                                </div>
                                <div className="resume-card-body">
                                    {experienceData.slice(Math.ceil(experienceData.length / 2)).map((exp, index) => (
                                        <div className="resume-card-item px-4 py-3 mt-5" key={index}>
                                            <p className="fw-extra-bold text-linear-1 mb-2">{exp.year}</p>
                                            <h5 className="">{exp.title}</h5>
                                            <p className="text-300 mb-0">{exp.company}</p>
                                            <p className="text-300 mb-0 mt-2 small">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="scroll-move-right position-relative pb-160 pt-lg-150">
                    <div className="d-flex align-items-center gap-5 wow img-custom-anim-top position-absolute top-50 start-50 translate-middle">
                        <h3 className="stroke fs-150 text-uppercase text-white">Branding . Marketing . User Interface</h3>
                    </div>
                </div>
            </section>

            <section id="skills" className="section-skills-1 position-relative section-padding">
                <div className="container">
                    <div className="row">
                        <div className="text-center mb-7">
                            <h3 className="ds-3 mt-3 mb-3 text-primary">My Skills</h3>
                            <span className="fs-5 fw-medium text-200">
                                I am proficient in turning complex problems into beautiful<br className="d-md-block d-none" />
                                and simple solutions that improve user satisfaction.
                            </span>
                        </div>
                        <div className="d-flex flex-wrap flex-lg-nowrap justify-content-center gap-3 mb-7 px-6">
                            {skillsData.map((skill, index) => (
                                <div className="skills" key={index}>
                                    <div className="skills-icon mb-5 d-flex justify-content-center align-items-center">
                                        <i className={`${skill.iconClass} fs-1`} style={{ color: skill.color }}></i>
                                    </div>
                                    <div className="skills-ratio text-center">
                                        <h3 className="count fw-semibold my-0"><span className="odometer fw-semibold" data-count={skill.level}></span>%</h3>
                                        <p className="text-400 fw-medium text-uppercase">{skill.name}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="text-center">
                            <p className="fs-5 text-200 mb-0">In addition, I have basic programming knowledge such as: </p>
                            <div className="d-flex justify-content-center gap-1">
                                <a href="#" className="fs-5 fw-bold">HTML, </a>
                                <a href="#" className="fs-5 fw-bold">CSS, </a>
                                <a href="#" className="fs-5 fw-bold">Javascript, </a>
                                <a href="#" className="fs-5 fw-bold">Bootstrap, </a>
                                <a href="#" className="fs-5 fw-bold">TailwindCSS</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
