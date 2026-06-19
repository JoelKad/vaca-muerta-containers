const Navbar = () => {

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="navbar">

      <div className="logo" onClick={() => scrollTo("hero")}>
        VM Containers
      </div>

      <div className="links">
        <span onClick={() => scrollTo("services")}>Servicios</span>
        <span onClick={() => scrollTo("news")}>Contexto</span>
        <span onClick={() => scrollTo("contact")}>Cotizar</span>
      </div>

    </nav>
  );
};

export default Navbar;