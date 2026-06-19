import "./News.css";

const News = () => {
  return (
    <section className="news" id="news">

      <div className="news-header">
        <h2>Actualidad Vaca Muerta</h2>
        <p>
          Noticias e información del sector industrial.
        </p>
      </div>

      <div className="news-grid">

        <div className="news-card">
          <h3>Expansión de infraestructura energética</h3>
          <p>
            El crecimiento de proyectos en Neuquén impulsa la demanda de soluciones modulares.
          </p>
        </div>

        <div className="news-card">
          <h3>Aumento de actividad logística</h3>
          <p>
            La operación en zonas remotas requiere cada vez más transporte especializado y unidades móviles.
          </p>
        </div>

        <div className="news-card">
          <h3>Inversión sostenida en Vaca Muerta</h3>
          <p>
            Nuevos desarrollos fortalecen la cadena de proveedores industriales y de servicios.
          </p>
        </div>

      </div>

    </section>
  );
};

export default News;