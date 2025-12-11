export default function Services() {
    const services = [
        {
            title: "Desarrollo Web",
            description: "Construcción de sitios web rápidos, responsivos y accesibles utilizando tecnologías modernas como React y Next.js."
        },
        {
            title: "Diseño UI/UX",
            description: "Diseño de interfaces de usuario intuitivas y estéticamente agradables que mejoran la interacción y usabilidad."
        },
        {
            title: "Diseño Gráfico",
            description: "Creación de identidades visuales impactantes, material editorial y branding corporativo que comunica la esencia de tu marca."
        }
    ];

    return (
        <section id="services" className="section">
            <div className="container">
                <h2 className="section-title">Lo que hago</h2>
                <div className="services-grid">
                    {services.map((service, index) => (
                        <div key={index} className="service-card">
                            <span className="service-number">{String(index + 1).padStart(2, '0')}</span>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{service.title}</h3>
                            <p className="text-secondary">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
