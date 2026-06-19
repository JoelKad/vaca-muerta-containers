import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact" id="contact">

      <h2>Solicitar cotización</h2>

      <form className="contact-form">

        <input type="text" placeholder="Nombre" />
        <input type="text" placeholder="Empresa" />
        <input type="email" placeholder="Email" />
        <input type="tel" placeholder="Teléfono" />

        <textarea placeholder="Consulta o requerimiento" />

        <button type="submit">
          Enviar solicitud
        </button>

      </form>

    </section>
  );
};

export default Contact;