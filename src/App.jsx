import Hero from "./components/Hero/Hero";
import Services from "./components/Services/Services";
import News from "./components/News/News";
import Contact from "./components/Contact/Contact";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import WhatsappButton from "./components/WhatsappButton/WhatsappButton";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <News />
      <Contact />
      <Footer />

      <WhatsappButton />
    </>
  );
}

export default App;