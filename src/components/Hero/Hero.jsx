import "./Hero.css";

const Hero = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero" id="hero">
      <div className="hero-overlay" />

      <div className="hero-content">
        <h1>Vaca Muerta Containers</h1>

        <p>
          Venta, alquiler, traslado y modificación de contenedores para uso
          industrial en Vaca Muerta.
        </p>

        <div className="hero-actions">
          <button
            className="cta-primary"
            onClick={() => scrollTo("contact")}
          >
            Solicitar cotización
          </button>

          <button
            className="cta-secondary"
            onClick={() => scrollTo("services")}
          >
            Ver servicios
          </button>
        </div>

        <div className="hero-services">
          <div className="service-card" onClick={() => scrollTo("venta")}>
            Venta
          </div>

          <div className="service-card" onClick={() => scrollTo("alquiler")}>
            Alquiler
          </div>

          <div className="service-card" onClick={() => scrollTo("modificacion")}>
            Modificación
          </div>

          <div className="service-card" onClick={() => scrollTo("logistica")}>
            Logística
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;