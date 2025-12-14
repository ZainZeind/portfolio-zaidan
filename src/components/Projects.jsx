import React, { useState } from 'react';
import { projectsData } from '../data/portfolioData';

export default function Projects() {
    const [filter, setFilter] = useState('*');

    const filteredProjects = filter === '*'
        ? projectsData
        : projectsData.filter(project => project.category.toLowerCase().replace(/\s+/g, '-') === filter);

    return (
        <section className="section-work-1 position-relative pt-150 pb-120 bg-900 border-top border-800" id="work">
            <style>
                {`
                .custom-project-item {
                    transition: all 0.3s ease-in-out;
                    border: 1px solid transparent;
                    height: 100%;
                }
                .custom-project-item:hover {
                    background: linear-gradient(var(--tc-neutral-1000), var(--tc-neutral-1000)) padding-box, var(--tc-linear-2) border-box !important;
                    border: 1px solid transparent;
                }
                .custom-project-item .project-card-icon {
                    transition: all 0.3s ease-in-out;
                    color: var(--tc-neutral-0);
                    border: 1px solid var(--tc-neutral-0);
                    background: var(--tc-neutral-1000);
                }
                .custom-project-item:hover .project-card-icon {
                    color: var(--tc-neutral-1000);
                    border-color: transparent;
                    transform: rotate(45deg);
                    background: var(--tc-linear-1);
                }
                .custom-project-item .project-card-content h3 {
                    transition: all 0.3s ease-in-out;
                }
                .custom-project-item:hover .project-card-content h3 {
                    color: var(--tc-theme-primary-1);
                }
                `}
            </style>
            <div className="container">
                <div className="text-center mb-9">
                    <h3 className="ds-3 mt-3 mb-3 text-primary">Recent Projects</h3>
                    <span className="fs-5 fw-medium text-200">
                        I have worked on various complex web projects<br className="d-md-block d-none" />
                        and innovative digital solutions.
                    </span>
                </div>
            </div>
            <div className="bg-900 fillter-project" style={{ backgroundImage: 'url(assets/imgs/projects/projects-1/background.png)' }}>
                <div className="container">
                    <div className="text-start">
                        <div className="button-group filter-button-group filter-menu-active">
                            <button
                                className={`btn btn-md btn-filter mb-2 me-2 text-uppercase ${filter === '*' ? 'active' : ''}`}
                                onClick={() => setFilter('*')}
                            >
                                All Projects
                            </button>
                            {[...new Set(projectsData.map(item => item.category))].map((cat, i) => {
                                const filterVal = cat.toLowerCase().replace(/\s+/g, '-');
                                return (
                                    <button
                                        className={`btn btn-md btn-filter mb-2 me-2 text-uppercase ${filter === filterVal ? 'active' : ''}`}
                                        onClick={() => setFilter(filterVal)}
                                        key={i}
                                    >
                                        {cat}
                                    </button>
                                )
                            })}
                        </div>
                    </div>
                    <div className="row justify-content-between mt-6">
                        {filteredProjects.map((project) => (
                            <div className="col-lg-6 col-12 mb-4" key={project.id}>
                                <div className="project-item custom-project-item rounded-4 overflow-hidden position-relative p-md-4 p-3 bg-white">
                                    <a href={project.link || "#"} target="_blank" rel="noopener noreferrer">
                                        <img className="rounded-3 w-100 zoom-img" src={project.image} alt={project.title} />
                                    </a>
                                    <div className="d-flex align-items-center mt-4">
                                        <a href={project.link || "#"} target="_blank" rel="noopener noreferrer" className="project-card-content">
                                            <h3 className="fw-semibold">{project.title}</h3>
                                            <p>{project.description}</p>
                                        </a>
                                        <a href={project.link || "#"} target="_blank" rel="noopener noreferrer" className="project-card-icon icon-shape ms-auto icon-md rounded-circle">
                                            <i className="ri-arrow-right-up-line"></i>
                                        </a>
                                    </div>
                                    <div className="mt-2">
                                        {project.tags.map((tag, i) => (
                                            <span className="badge bg-light text-dark me-1" key={i}>{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
