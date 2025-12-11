export default function Projects() {
    const projects = [
        {
            title: "Dashboard Emprendedores",
            category: "Aplicación Web",
            description: "Un panel de control para gestionar emprendedores y sus actividades.",
            link: "https://github.com/marcxoo/dashboard-emprendedores",
            tags: ["React", "Dashboard", "Gestión"],
            image: "/images/dashboard-project.png"
        }
    ];

    return (
        <section id="projects" className="section">
            <div className="container">
                <h2 className="section-title">Trabajos Seleccionados</h2>
                <div className="projects-grid grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
                    {projects.map((project, index) => (
                        <a
                            key={index}
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-card"
                        >
                            <div className="project-image-container">
                                {project.image ? (
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                ) : (
                                    <div className="project-image-placeholder"></div>
                                )}
                            </div>
                            <div className="project-info">
                                <div className="project-meta">
                                    <h3 className="heading-md" style={{ fontSize: '1.25rem' }}>{project.title}</h3>
                                    <span className="text-secondary" style={{ fontSize: '0.9rem' }}>{project.category}</span>
                                </div>
                                <p className="text-secondary" style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>
                                    {project.description}
                                </p>
                                <div className="project-tags">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="tag">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
                <div style={{ marginTop: '6rem', textAlign: 'center' }}>
                    <a
                        href="https://github.com/marcxoo"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                    >
                        View Full GitHub Profile
                    </a>
                </div>
            </div>
        </section>
    )
}
