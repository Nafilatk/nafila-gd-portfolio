import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import "./MobileNavigation.css";

const navigationItems = [
  { label: "Home", to: "/#hero" },
  { label: "About", to: "/#about" },
  { label: "Selected work", to: "/#works" },
  { label: "Skills & tools", to: "/#skills" },
  { label: "Experience", to: "/#experience" },
  { label: "Contact", to: "/#contact" },
];

export default function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      {isOpen && (
        <button
          className="mobile-navigation-backdrop"
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setIsOpen(false)}
        />
      )}
      <nav className="mobile-navigation" aria-label="Mobile navigation">
        <button
          className="mobile-navigation-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation-panel"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          <span>{isOpen ? "Close" : "Menu"}</span>
        </button>
        <div
          className="mobile-navigation-panel"
          id="mobile-navigation-panel"
          hidden={!isOpen}
        >
          {navigationItems.map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setIsOpen(false)}>
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
