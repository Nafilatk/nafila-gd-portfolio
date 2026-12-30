import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <p className="footer-credit">NAFILA TK © 2026</p>
      <p className="footer-message">DESIGNED WITH CREATIVITY</p>
      <Link className="footer-top-link" to="/#hero">BACK TO TOP <ArrowUp size={14} /></Link>
    </footer>
  );
}
