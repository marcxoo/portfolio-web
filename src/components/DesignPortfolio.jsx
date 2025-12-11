export default function DesignPortfolio() {
    return (
        <section id="design" className="section">
            <div className="container">
                <h2 className="section-title">Design Portfolio</h2>

                {/* Branding Highlight */}
                <div style={{ marginBottom: '6rem' }}>
                    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', alignItems: 'center', gap: '4rem' }}>
                        <div>
                            <span className="tag" style={{ marginBottom: '1rem', display: 'inline-block' }}>Branding & Identity</span>
                            <h3 className="heading-lg" style={{ marginBottom: '1.5rem' }}>VIGIAKOR</h3>
                            <p className="text-secondary" style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
                                Empresa de seguridad privada. El diseño de la marca se centró en transmitir confianza y autoridad.
                                A través de una paleta de azules sólidos y una tipografía robusta, se conceptualizó un logotipo angular y potente.
                            </p>
                        </div>
                        <div className="project-image-container" style={{ width: '100%' }}>
                            <img src="/images/vigiakor-branding.png" alt="Vigiakor Branding" style={{ width: '100%', height: 'auto', borderRadius: '8px', display: 'block' }} />
                        </div>
                    </div>
                </div>

                {/* Logofolio */}
                <div style={{ padding: '8rem 0', borderTop: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 2rem' }}>

                        {/* Centered Header */}
                        <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
                            <h2 className="section-title">Logofolio</h2>
                        </div>

                        {/* Immersive Gallery Grid - Circular */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', // Slightly larger min-width
                            gap: '3rem',
                            justifyItems: 'center'
                        }}>
                            {[
                                {
                                    name: "Refruit",
                                    desc: "Saborea la fruta",
                                    image: "/images/refruit-branding.png",
                                    bg: "#ced1c8" // Darker/warmer sage grey to frame match
                                },
                                {
                                    name: "Vigiakor",
                                    desc: "Seguridad Privada",
                                    image: "/images/vigiakor-logo-branding.png",
                                    bg: "#ced1c8"
                                },
                                {
                                    name: "Miss Erika",
                                    desc: "Educación",
                                    image: "/images/miss-erika-branding.png",
                                    bg: "#ced1c8"
                                },
                                {
                                    name: "Gubal Sciences",
                                    desc: "Biotechnology",
                                    image: "/images/gubal-branding.png",
                                    bg: "#ced1c8"
                                },
                                {
                                    name: "Reseek",
                                    desc: "Crece, Innova, Trasciende",
                                    image: "/images/reseek-branding.png",
                                    bg: "#ced1c8"
                                },
                                {
                                    name: "Asoservir",
                                    desc: "Servicio de Alimentación",
                                    image: "/images/asoservir-branding.png",
                                    bg: "#ced1c8"
                                }
                            ].map((logo, index) => (
                                <div key={index}
                                    className="group"
                                    style={{
                                        position: 'relative',
                                        backgroundColor: logo.bg,
                                        width: '100%',
                                        maxWidth: '320px',
                                        aspectRatio: '1',
                                        borderRadius: '50%',
                                        overflow: 'hidden',
                                        cursor: 'pointer',
                                        border: '1px solid transparent', // Removed visible border
                                        transition: 'all 0.4s ease',
                                        boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
                                        e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(0,0,0,0.2)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                        e.currentTarget.style.boxShadow = '0 10px 30px -10px rgba(0,0,0,0.1)';
                                    }}
                                >
                                    {/* Image Background */}
                                    <div style={{
                                        width: '100%',
                                        height: '100%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        padding: '0', // NO PADDING for full bleed
                                    }}>
                                        {logo.image ? (
                                            <img src={logo.image} alt={logo.name} style={{
                                                width: '95%', // increased slightly to minimize any potential edge gaps
                                                height: '95%',
                                                objectFit: 'contain',
                                                transition: 'transform 0.5s ease',
                                            }}
                                                className="logo-img"
                                            />
                                        ) : (
                                            <div style={{ fontSize: '2rem' }}>{logo.name}</div>
                                        )}
                                    </div>

                                    {/* Hover Overlay (Circular) */}
                                    <div style={{
                                        position: 'absolute',
                                        inset: 0,
                                        background: 'rgba(0,0,0,0.7)',
                                        opacity: 0,
                                        transition: 'all 0.3s ease',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        textAlign: 'center',
                                        padding: '1rem',
                                        backdropFilter: 'blur(2px)'
                                    }}
                                        className="overlay"
                                    >
                                        <h3 style={{ color: '#fff', fontSize: '1.25rem', fontFamily: 'var(--font-serif)', marginBottom: '0.25rem' }}>{logo.name}</h3>
                                        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem' }}>{logo.desc}</p>
                                    </div>
                                    <style>{`
                                    .group:hover .overlay {
                                        opacity: 1 !important;
                                    }
                                    .group:hover .logo-img {
                                        transform: scale(1.1) !important;
                                    }
                                `}</style>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>

                {/* Diseño Editorial / Maquetación Section */}
                <div style={{
                    marginTop: '4rem',
                    paddingTop: '3rem',
                    borderTop: '1px solid var(--border-color)',
                    maxWidth: '900px', // Contain the width heavily
                    margin: '4rem auto 0' // Center it
                }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 className="section-title">
                            Diseño Editorial - Maquetación
                        </h2>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginTop: '-1rem' }}>
                            Composición, estructura y diseño para medios impresos y digitales
                        </p>
                    </div>

                    {/* PROJECT 1: Apple Vision Pro Brochure */}
                    <div style={{ marginBottom: '5rem' }}>
                        <h3 style={{
                            textAlign: 'center',
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.5rem',
                            marginBottom: '1.5rem',
                            color: 'var(--text-primary)'
                        }}>Tríptico: Apple Vision Pro</h3>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(2, 1fr)', // Explicit 2-column grid
                            gap: '1.5rem',
                        }}>
                            {/* Outside View (Maqueta) - TOP, Spans Full Width */}
                            <div className="group" style={{
                                position: 'relative',
                                overflow: 'hidden',
                                borderRadius: '12px',
                                cursor: 'zoom-in',
                                gridColumn: '1 / -1' // SPAN FULL WIDTH
                            }}>
                                <img
                                    src="/images/brochure-outside.png"
                                    alt="Exterior"
                                    style={{ width: '100%', height: 'auto', display: 'block', transition: 'transform 0.5s ease' }}
                                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                />
                            </div>

                            {/* Inside View - Left (Mockup) */}
                            <div className="group" style={{
                                position: 'relative',
                                overflow: 'hidden',
                                borderRadius: '12px',
                                cursor: 'zoom-in',
                                aspectRatio: '4/3' // Enforce aspect ratio
                            }}>
                                <img
                                    src="/images/brochure-inside.png"
                                    alt="Interior"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover', // Fill the box
                                        display: 'block',
                                        transition: 'transform 0.5s ease'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                />
                            </div>

                            {/* Technical View - Right (Flat Plan) */}
                            <div className="group" style={{
                                position: 'relative',
                                overflow: 'hidden',
                                borderRadius: '12px',
                                cursor: 'zoom-in',
                                aspectRatio: '4/3', // Match Left aspect ratio
                                backgroundColor: '#f0f0f0', // Match standard mockup background grey
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <img
                                    src="/images/brochure-flat.png"
                                    alt="Plano"
                                    style={{
                                        width: '95%',
                                        height: 'auto',
                                        maxHeight: '95%',
                                        objectFit: 'contain',
                                        display: 'block',
                                        transition: 'transform 0.5s ease'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                />
                            </div>
                        </div>
                    </div>

                    {/* PROJECT 2: Stardust Magazine */}
                    <div>
                        <h3 style={{
                            textAlign: 'center',
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.5rem',
                            marginBottom: '1.5rem',
                            color: 'var(--text-primary)'
                        }}>Revista: Stardust "Disney Pixar"</h3>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(2, 1fr)', // Explicit 2-column grid
                            gap: '1.5rem',
                        }}>
                            {/* Cover View (Maqueta) - TOP, Spans Full Width */}
                            <div className="group" style={{
                                position: 'relative',
                                overflow: 'hidden',
                                borderRadius: '12px',
                                cursor: 'zoom-in',
                                gridColumn: '1 / -1' // SPAN FULL WIDTH
                            }}>
                                <img
                                    src="/images/stardust-cover.png"
                                    alt="Revista Portada"
                                    style={{ width: '100%', height: 'auto', display: 'block', transition: 'transform 0.5s ease' }}
                                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                />
                            </div>

                            {/* Inner View - Left (Mockup) */}
                            <div className="group" style={{
                                position: 'relative',
                                overflow: 'hidden',
                                borderRadius: '12px',
                                cursor: 'zoom-in',
                                aspectRatio: '4/3' // Enforce aspect ratio
                            }}>
                                <img
                                    src="/images/stardust-inner.png"
                                    alt="Revista Interior"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover', // Fill the box
                                        display: 'block',
                                        transition: 'transform 0.5s ease'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                />
                            </div>

                            {/* Technical View - Right (Flat Plan) */}
                            <div className="group" style={{
                                position: 'relative',
                                overflow: 'hidden',
                                borderRadius: '12px',
                                cursor: 'zoom-in',
                                aspectRatio: '4/3', // Match Left aspect ratio
                                backgroundColor: '#f0f0f0', // Match standard mockup background grey
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <img
                                    src="/images/stardust-flat.png"
                                    alt="Maquetación Indesign"
                                    style={{
                                        width: '95%',
                                        height: 'auto',
                                        maxHeight: '95%',
                                        objectFit: 'contain',
                                        display: 'block',
                                        transition: 'transform 0.5s ease'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                />
                            </div>
                        </div>
                    </div>

                </div>

                {/* Social Media Section */}
                <div style={{
                    marginTop: '4rem',
                    paddingTop: '3rem',
                    borderTop: '1px solid var(--border-color)',
                    maxWidth: '900px',
                    margin: '4rem auto 0'
                }}>
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h2 className="section-title">
                            Social Media
                        </h2>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginTop: '-1rem' }}>
                            Estrategia visual y diseño de contenido para redes sociales
                        </p>
                    </div>

                    <div className="group" style={{
                        position: 'relative',
                        overflow: 'hidden',
                        borderRadius: '12px',
                        cursor: 'zoom-in',
                        boxShadow: '0 20px 40px -20px rgba(0,0,0,0.3)'
                    }}>
                        <img
                            src="/images/social-media-showcase.png"
                            alt="Social Media Design Showcase"
                            style={{ width: '100%', height: 'auto', display: 'block', transition: 'transform 0.5s ease' }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}
