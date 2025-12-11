import { PiGithubLogoFill, PiLinkedinLogoFill } from "react-icons/pi";

export default function Contact() {
    return (
        <section id="contact" className="section">
            <div className="container">
                <h2 className="section-title">Conectemos</h2>
                <div className="contact-grid">
                    <div className="contact-info">
                        <p className="heading-lg">
                            ¿Tienes un proyecto en mente? Hablemos y creemos algo significativo.
                        </p>
                    </div>
                    <div className="contact-info">
                        <div className="contact-item">
                            <h4>Email</h4>
                            <p><a href="mailto:hello@portfolio.com" className="btn-link">marcosloja93@gmail.com</a></p>
                        </div>
                        <div className="contact-item">
                            <h4>Redes Sociales</h4>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                                <a href="https://github.com/marcxoo" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary" style={{ fontSize: '1.5rem' }}>
                                    <PiGithubLogoFill />
                                </a>
                                <a href="https://www.linkedin.com/in/marcos-loja/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary" style={{ fontSize: '1.5rem' }}>
                                    <PiLinkedinLogoFill />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="footer-signature-container">
                    <div className="footer-signature-track">
                        {/* Repeated text for seamless scrolling */}
                        {[...Array(8)].map((_, i) => (
                            <span key={i} className="footer-signature-text">MARCOS.LOJA</span>
                        ))}
                    </div>
                </div>

                <footer className="footer" style={{ marginTop: '2rem', color: 'var(--text-tertiary)', fontSize: '0.875rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem', width: '100%' }}>
                        <p>&copy; {new Date().getFullYear()} ML. Todos los derechos reservados.</p>
                    </div>
                </footer>
            </div>
        </section>
    )
}
