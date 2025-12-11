import { FaReact, FaFigma, FaWordpress, FaElementor, FaFilm } from 'react-icons/fa';
import { SiAdobephotoshop, SiAdobeillustrator, SiAdobeindesign, SiAdobeaftereffects } from 'react-icons/si';

export default function Skills() {
    const skills = [
        { name: "WordPress", level: "Intermedio", icon: <FaWordpress /> },
        { name: "Elementor", level: "Intermedio", icon: <FaElementor /> },
        { name: "React", level: "Intermedio", icon: <FaReact /> },
        { name: "UI/UX Design", level: "Intermedio", icon: <FaFigma /> },
        { name: "Photoshop", level: "Intermedio", icon: <SiAdobephotoshop /> },
        { name: "Illustrator", level: "Avanzado", icon: <SiAdobeillustrator /> },
        { name: "InDesign", level: "Avanzado", icon: <SiAdobeindesign /> },
        { name: "After Effects", level: "Intermedio", icon: <SiAdobeaftereffects /> },
        { name: "Final Cut Pro", level: "Intermedio", icon: <FaFilm /> }
    ];

    // Duplicate skills for seamless loop
    const marqueeSkills = [...skills, ...skills];

    return (
        <section id="skills" className="section" style={{ overflow: 'hidden' }}>
            <div className="container">
                <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '3rem' }}>Habilidades</h2>

                <div className="marquee-wrapper" style={{
                    position: 'relative',
                    width: '100vw',
                    marginLeft: 'calc(-50vw + 50%)', // Break out of container
                    overflow: 'hidden',
                    maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)', // Fade edges
                    WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
                }}>
                    <div className="marquee-track" style={{
                        display: 'flex',
                        gap: '2rem',
                        width: 'max-content',
                        animation: 'scroll 50s linear infinite',
                        padding: '1rem 0'
                    }}>
                        {marqueeSkills.map((skill, index) => (
                            <div key={index} className="skill-card" style={{
                                minWidth: '160px', // Fixed width for consistent scroll
                                flexShrink: 0,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                padding: '1.5rem',
                                backgroundColor: 'var(--bg-secondary)',
                                borderRadius: '12px',
                                border: '1px solid var(--border-color)',
                                whiteSpace: 'normal' // Allow text wrap inside card if needed
                            }}>
                                <div className="skill-icon" style={{
                                    fontSize: '2.5rem',
                                    marginBottom: '1rem',
                                    color: 'var(--text-primary)',
                                    display: 'flex',
                                    justifyContent: 'center'
                                }}>
                                    {skill.icon}
                                </div>
                                <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem', textAlign: 'center' }}>{skill.name}</h3>
                                <p className="text-secondary" style={{ fontSize: '0.8rem', margin: 0 }}>{skill.level}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <style>{`
                    @keyframes scroll {
                        from { transform: translateX(0); }
                        to { transform: translateX(-50%); }
                    }
                    .marquee-track:hover {
                        animation-play-state: paused;
                    }
                `}</style>
            </div>
        </section>
    );
}
