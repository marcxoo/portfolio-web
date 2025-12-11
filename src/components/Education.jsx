import { useRef } from 'react';
import { PiCertificateThin } from 'react-icons/pi';
import { BiTime } from 'react-icons/bi';

export default function Education() {
    const education = [
        {
            degree: "Licenciado en Diseño Gráfico y Publicidad",
            school: "Universidad Estatal de Milagro",
            period: "6 Años",
            level: "Tercer Nivel",
            type: "formal"
        }
    ];

    const certifications = [
        {
            title: "Diplomado en Comunicación y Marketing Digital",
            school: "Universidad Estatal de Milagro",
            hours: "120 horas"
        },
        {
            title: "Diplomado en Análisis de Datos Mediante SPSS",
            school: "Universidad Estatal de Milagro",
            hours: "60 horas"
        },
        {
            title: "Diplomado en Seguridad Informática",
            school: "Universidad Estatal de Milagro",
            hours: "40 horas"
        },
        {
            title: "Diplomado en Merchandising y Técnicas de Ventas",
            school: "Universidad Estatal de Milagro",
            hours: "40 horas"
        },
        {
            title: "Diplomado en Comunicación Estratégica",
            school: "Universidad Estatal de Milagro",
            hours: "40 horas"
        },
        {
            title: "Diplomado en Uso de Herramientas Digitales",
            school: "Universidad Estatal de Milagro",
            hours: "40 horas"
        },
        {
            title: "Graphic Design",
            school: "Coursera - Adobe",
            hours: "25 horas"
        },
        {
            title: "Designing for User Experience",
            school: "Microsoft",
            hours: "24 horas"
        }
    ];

    return (
        <section id="education" className="section">
            <div className="container">
                <h2 className="section-title">Educación</h2>

                <div style={{ maxWidth: '900px', margin: '0 auto' }}>

                    {/* ===== Formación Académica ===== */}
                    <div style={{ marginBottom: '6rem' }}>
                        <h3 className="heading-lg" style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '1.75rem' }}>Formación Académica</h3>

                        <div className="timeline-wrapper" style={{ position: 'relative', paddingLeft: '2rem' }}>
                            {/* Vertical Line */}
                            <div className="timeline-line" style={{
                                position: 'absolute', left: '0', top: '0', bottom: '0', width: '1px', backgroundColor: 'var(--border-color)'
                            }}></div>

                            {education.map((edu, index) => (
                                <div key={index} className="timeline-item" style={{ position: 'relative', paddingLeft: '2rem' }}>
                                    <div className="timeline-dot" style={{
                                        position: 'absolute', left: '-2.45rem', top: '0.5rem', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--text-primary)', outline: '4px solid var(--bg-primary)'
                                    }}></div>

                                    <div className="timeline-header">
                                        <span className="timeline-period" style={{
                                            display: 'inline-block', fontSize: '0.85rem', letterSpacing: '0.05em', color: 'var(--text-primary)', marginBottom: '0.5rem', border: '1px solid var(--border-color)', padding: '0.25rem 0.75rem', borderRadius: '99px'
                                        }}>
                                            {edu.period}
                                        </span>
                                        <h3 className="heading-md" style={{ fontSize: '1.75rem', marginTop: '0.75rem', marginBottom: '0.25rem' }}>
                                            {edu.degree}
                                        </h3>
                                        <h4 style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', fontWeight: '400', fontFamily: 'var(--font-serif)', marginBottom: '1rem' }}>
                                            {edu.school}
                                        </h4>
                                        <span className="tag" style={{
                                            padding: '0.25rem 0.75rem', border: '1px solid var(--border-color)', borderRadius: '4px', fontSize: '0.8rem', color: 'var(--text-secondary)'
                                        }}>
                                            {edu.level}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ===== Certificaciones ===== */}
                    <div>
                        <h3 className="heading-lg" style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '1.75rem' }}>Certificaciones</h3>

                        <div className="cert-grid" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                            gap: '1.5rem'
                        }}>
                            {certifications.map((cert, index) => (
                                <div key={index} className="cert-card group" style={{
                                    position: 'relative',
                                    padding: '2rem',
                                    backgroundColor: 'var(--bg-secondary)',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: '16px',
                                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                    overflow: 'hidden',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    height: '100%',
                                    cursor: 'default'
                                }}>
                                    {/* Hover Gradient Glow - Adaptive opacity */}
                                    <div className="cert-glow" style={{
                                        position: 'absolute',
                                        top: 0, left: 0, right: 0, bottom: 0,
                                        background: 'radial-gradient(circle at top right, var(--text-primary), transparent 70%)',
                                        opacity: 0,
                                        mixBlendMode: 'overlay',
                                        transition: 'opacity 0.4s ease',
                                        pointerEvents: 'none'
                                    }}></div>

                                    <div>
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'start',
                                            marginBottom: '1rem'
                                        }}>
                                            <div style={{
                                                width: '40px',
                                                height: '40px',
                                                borderRadius: '10px',
                                                backgroundColor: 'rgba(125,125,125,0.1)', // Subtle contrast in both modes
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontSize: '1.25rem',
                                                color: 'var(--text-primary)'
                                            }}>
                                                <PiCertificateThin />
                                            </div>
                                            <span style={{
                                                fontSize: '0.75rem',
                                                color: 'var(--text-tertiary)',
                                                border: '1px solid var(--border-color)',
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: '99px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '0.35rem'
                                            }}>
                                                <BiTime /> {cert.hours}
                                            </span>
                                        </div>

                                        <h4 style={{
                                            fontSize: '1.1rem',
                                            fontWeight: '600',
                                            marginBottom: '0.5rem',
                                            lineHeight: '1.4',
                                            color: 'var(--text-primary)'
                                        }}>
                                            {cert.title}
                                        </h4>
                                        <p className="text-secondary" style={{
                                            fontSize: '0.9rem',
                                            fontFamily: 'var(--font-serif)',
                                            color: 'var(--text-secondary)',
                                            fontStyle: 'italic'
                                        }}>
                                            {cert.school}
                                        </p>
                                    </div>

                                    {/* Subtle decorative line */}
                                    <div style={{
                                        marginTop: '1.5rem',
                                        height: '1px',
                                        width: '100%',
                                        background: 'linear-gradient(to right, var(--border-color), transparent)',
                                    }}></div>

                                    <style>{`
                                        .cert-card:hover {
                                            transform: translateY(-5px);
                                            border-color: var(--text-secondary);
                                            box-shadow: 0 10px 40px -10px rgba(0,0,0,0.1); /* Softer shadow */
                                        }
                                        .cert-card:hover .cert-glow {
                                            opacity: 0.1; /* Subtle glow */
                                        }
                                    `}</style>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
