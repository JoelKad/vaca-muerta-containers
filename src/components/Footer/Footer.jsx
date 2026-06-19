import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>Vaca Muerta Containers</h3>

        <p>
          Soluciones en venta, alquiler y modificación de contenedores
          para la industria en Vaca Muerta.
        </p>

        <div className="footer-links">
          <span>Servicios</span>
          <span>Contacto</span>
          <span>WhatsApp</span>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Vaca Muerta Containers. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;