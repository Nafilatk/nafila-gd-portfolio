import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ProjectDetails from "./pages/ProjectDetails";

function ScrollToAnchor() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (pathname !== "/") return;
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(hash.slice(1));
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [hash, pathname]);

  return null;
}

function RouteFooter() {
  const { pathname } = useLocation();
  return pathname === "/" ? null : <Footer />;
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <ScrollToAnchor />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/works/:slug" element={<ProjectDetails />} />
          <Route path="*" element={<main className="page-shell not-found"><p className="eyebrow">404</p><h1>Page not found.</h1></main>} />
        </Routes>
        <RouteFooter />
      </div>
    </BrowserRouter>
  );
}
