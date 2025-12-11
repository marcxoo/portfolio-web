export default function Experience() {
    const experiences = [
        {
            role: "Diseñador Gráfico Autónomo",
            company: "Profesional Independiente",
            period: "Sept 2024 – Presente",
            bullets: [
                "Desarrollo de manuales corporativos y branding para asociaciones de servicios.",
                "Diseño y creación de sitios web responsivos con Elementor Pro y WordPress.",
                "Animación de logotipos y personajes mediante After Effects para fortalecer la identidad visual.",
                "Maquetación de libros de arte y materiales gráficos utilizando InDesign."
            ]
        },
        {
            role: "Productor de Contenidos Web",
            company: "Gubal Sciences",
            period: "Ago 2023 – Sept 2024",
            bullets: [
                "Gestión integral de redes sociales, creación de contenido y planificación de estrategias de marketing digital.",
                "Diseño y desarrollo de sitios web con WordPress, incluyendo implementación de SEO.",
                "Creación de etiquetas y catálogos de productos para e-commerce, optimizando la coherencia visual y UX."
            ]
        }
    ];

    return (
        <section id="experience" className="section">
            <div className="container">
                <h2 className="section-title">Experiencia</h2>

                <div className="timeline-wrapper" style={{
                    position: 'relative',
                    maxWidth: '800px',
                    margin: '0 auto',
                    paddingLeft: '2rem'
                }}>
                    {/* Vertical Line */}
                    <div className="timeline-line" style={{
                        position: 'absolute',
                        left: '0',
                        top: '0',
                        bottom: '0',
                        width: '1px',
                        backgroundColor: 'var(--border-color)'
                    }}></div>

                    {experiences.map((exp, index) => (
                        <div key={index} className="timeline-item" style={{
                            position: 'relative',
                            marginBottom: '4rem',
                            paddingLeft: '2rem'
                        }}>
                            {/* Dot */}
                            <div className="timeline-dot" style={{
                                position: 'absolute',
                                left: '-2.45rem',
                                top: '0.5rem',
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                backgroundColor: 'var(--text-primary)',
                                outline: '4px solid var(--bg-primary)'
                            }}></div>

                            {/* Header Group */}
                            <div className="timeline-header" style={{ marginBottom: '1.5rem' }}>
                                <span className="timeline-period" style={{
                                    display: 'inline-block',
                                    fontSize: '0.85rem',
                                    letterSpacing: '0.05em',
                                    color: 'var(--text-primary)',
                                    marginBottom: '0.5rem',
                                    border: '1px solid var(--border-color)',
                                    padding: '0.25rem 0.75rem',
                                    borderRadius: '99px'
                                }}>
                                    {exp.period}
                                </span>

                                <h3 className="heading-md" style={{
                                    fontSize: '1.75rem',
                                    marginTop: '0.75rem',
                                    marginBottom: '0.25rem'
                                }}>
                                    {exp.role}
                                </h3>

                                <h4 style={{
                                    fontSize: '1.1rem',
                                    color: 'var(--text-secondary)',
                                    fontWeight: '400',
                                    fontFamily: 'var(--font-serif)'
                                }}>
                                    {exp.company}
                                </h4>
                            </div>

                            {/* Bullet Points */}
                            <ul className="timeline-bullets" style={{
                                listStyle: 'none',
                                padding: 0
                            }}>
                                {exp.bullets.map((bullet, i) => (
                                    <li key={i} style={{
                                        position: 'relative',
                                        paddingLeft: '1.5rem',
                                        marginBottom: '0.75rem',
                                        color: 'var(--text-secondary)'
                                    }}>
                                        <span style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0.6em',
                                            width: '6px',
                                            height: '1px',
                                            backgroundColor: 'var(--text-tertiary)'
                                        }}></span>
                                        {bullet}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
