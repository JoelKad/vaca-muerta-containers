import "./WhatsappButton.css";
import { FaWhatsapp } from "react-icons/fa";

const WhatsappButton = () => {
  return (
    <a
      className="whatsapp-button"
      href="https://wa.me/549XXXXXXXXXX"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaWhatsapp />
    </a>
  );
};

export default WhatsappButton;