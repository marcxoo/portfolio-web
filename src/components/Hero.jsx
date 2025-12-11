export default function Hero() {
    return (
        <section className="hero" style={{ position: 'relative', overflow: 'hidden' }}>
            {/* Ambient Spotlight Background */}
            {/* Ambient Spotlight Background */}
            <div className="hero-spotlight"></div>

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div className="hero-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                    {/* Tiny Eyebrow Label */}
                    <span className="animate-fade-in" style={{
                        display: 'inline-block',
                        marginBottom: '1.5rem',
                        fontSize: '0.875rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        color: 'var(--text-secondary)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        padding: '0.5rem 1rem',
                        borderRadius: '99px',
                        backdropFilter: 'blur(4px)'
                    }}>
                        Hola, soy un Diseñador
                    </span>

                    {/* Main Headline */}
                    <div className="hero-headline-container" style={{ position: 'relative', cursor: 'default' }}>
                        <h1 className="heading-xl animate-fade-in delay-1" style={{ maxWidth: '1000px', marginInline: 'auto' }}>
                            <span className="gradient-reveal">Construyendo</span>{' '}
                            <span className="gradient-reveal" style={{ fontFamily: 'var(--font-serif)', fontWeight: '400', fontStyle: 'italic', paddingRight: '0.2em' }}>EXPERIENCIAS</span> <br />
                            <span className="gradient-reveal">digitales que trascienden.</span>
                        </h1>
                    </div>

                    {/* Description */}
                    <p className="text-lg text-secondary animate-fade-in delay-2" style={{
                        marginTop: '2.5rem',
                        maxWidth: '580px',
                        marginInline: 'auto',
                        lineHeight: '1.8',
                        fontSize: '1.125rem'
                    }}>
                        Creo sitios web y aplicaciones minimalistas de alto rendimiento que fusionan <span style={{ color: 'var(--text-primary)' }}>propósito</span> con <span style={{ color: 'var(--text-primary)' }}>estética</span>.
                    </p>

                    {/* CTAs */}
                    <div className="hero-cta animate-fade-in delay-3" style={{ marginTop: '3.5rem' }}>
                        <a href="#projects" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1rem' }}>
                            Ver mi Trabajo
                        </a>
                        <a href="#contact" className="btn btn-outline" style={{ padding: '1rem 2.5rem', fontSize: '1rem' }}>
                            Contáctame
                        </a>
                    </div>
                </div>
            </div>

            <style>{`
                .hero-headline-container {
                    perspective: 1000px;
                }

                /* Gradient Text: Liquid Metal Flow */
                .gradient-reveal {
                    background-size: 300% auto;
                    background-image: linear-gradient(to right, var(--gradient-text-start) 0%, var(--gradient-text-mid) 50%, var(--gradient-text-end) 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    display: inline-block;
                    transition: all 0.8s ease;
                }
                .gradient-reveal:hover {
                    background-position: 100% center;
                    filter: drop-shadow(0 0 15px rgba(255, 255, 255, 0.3));
                    transform: scale(1.02);
                    cursor: pointer;
                }
            `}</style>
        </section>
    )
}
