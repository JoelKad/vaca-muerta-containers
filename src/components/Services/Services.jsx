import "./Services.css";

const Services = () => {
  return (
    <section className="services" id="services">

      <div className="services-grid">

        <div className="service-item" id="venta">
          <h2>Venta de contenedores</h2>
          <p>
            Unidades listas para uso industrial o adaptación en proyectos de Vaca Muerta.
          </p>
        </div>

        <div className="service-item" id="alquiler">
          <h2>Alquiler para obradores</h2>
          <p>
            Soluciones temporales para campamentos, obras y operaciones industriales.
          </p>
        </div>

        <div className="service-item" id="modificacion">
          <h2>Modificación industrial</h2>
          <p>
            Adaptación de contenedores para oficinas, talleres o módulos habitables.
          </p>
        </div>

        <div className="service-item" id="logistica">
          <h2>Logística y traslado</h2>
          <p>
            Transporte seguro y coordinado hacia y dentro de la zona de Vaca Muerta.
          </p>
        </div>

      </div>

    </section>
  );
};

export default Services;