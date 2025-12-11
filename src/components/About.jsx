export default function About() {
    return (
        <section id="about" className="section">
            <div className="container">
                <div style={{ maxWidth: '900px', margin: '0 auto' }}>

                    {/* Editorial Lead Statement */}
                    <h2 style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                        fontWeight: '400',
                        lineHeight: '1.3',
                        textAlign: 'center',
                        letterSpacing: '0.02em',
                        marginBottom: '4rem',
                        color: 'var(--text-primary)'
                    }}>
                        "Soy un diseñador que está incursionando en el diseño web, uniendo la <span style={{ color: 'var(--text-secondary)' }}>lógica funcional</span> con la <span style={{ color: 'var(--text-secondary)' }}>belleza estética</span>."
                    </h2>

                    {/* Decorative Divider */}
                    <div style={{
                        width: '60px',
                        height: '1px',
                        backgroundColor: 'var(--border-color)',
                        margin: '0 auto 4rem auto'
                    }}></div>

                    {/* Content Columns */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '4rem',
                        fontSize: '1.05rem',
                        lineHeight: '1.8',
                        color: 'var(--text-secondary)'
                    }}>
                        <p>
                            Mi viaje comenzó con la curiosidad de cómo funcionaban las cosas en la web. Con el tiempo, esa curiosidad evolucionó hacia una carrera construyendo aplicaciones robustas. Me motiva el desafío de resolver problemas complejos con soluciones simples y elegantes.
                        </p>
                        <p>
                            Cuando no estoy diseñando, me encontrarás explorando nuevas tendencias digitales, mejorando mis habilidades en desarrollo web o buscando inspiración para mi próximo proyecto creativo. Creo que el aprendizaje continuo es la clave para crecer en esta industria en constante evolución.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
