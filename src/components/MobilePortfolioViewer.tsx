import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode, type UIEvent } from "react";
import { ChevronLeft, ChevronRight, Maximize, Minimize } from "lucide-react";
import "./MobilePortfolioViewer.css";

interface MobilePortfolioViewerProps {
  children: ReactNode;
  pageCount: number;
}

export default function MobilePortfolioViewer({
  children,
  pageCount,
}: MobilePortfolioViewerProps) {
  const viewerRef = useRef<HTMLDivElement>(null);
  const pagesRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenMessage, setFullscreenMessage] = useState("");

  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(document.fullscreenElement === viewerRef.current);
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  const goToPage = useCallback((index: number) => {
    const scroller = pagesRef.current;
    const page = scroller?.querySelectorAll<HTMLElement>(".portfolio-pdf-page")[index];
    if (!scroller || !page) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollTo({
      left: page.offsetLeft,
      behavior: reduceMotion ? "auto" : "smooth",
    });
    setCurrentPage(index);
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToPage(Math.min(currentPage + 1, pageCount - 1));
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToPage(Math.max(currentPage - 1, 0));
    }
  };

  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    const scroller = event.currentTarget;
    const index = Math.round(scroller.scrollLeft / scroller.clientWidth);
    setCurrentPage(Math.max(0, Math.min(index, pageCount - 1)));
  };

  const toggleFullscreen = async () => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    setFullscreenMessage("");
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (document.fullscreenEnabled && viewer.requestFullscreen) {
        await viewer.requestFullscreen();
      } else {
        setFullscreenMessage("Fullscreen viewing is not available in this browser.");
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "The fullscreen request failed.";
      setFullscreenMessage(`Unable to open fullscreen: ${message}`);
    }
  };

  return (
    <div className="mobile-portfolio-viewer" ref={viewerRef}>
      <header className="portfolio-viewer-toolbar">
        <p>NAFILA TK <span>/</span> PORTFOLIO</p>
        <p>LANDSCAPE EDITION</p>
        {typeof document !== "undefined" && document.fullscreenEnabled && (
          <button
            className="portfolio-fullscreen-button"
            type="button"
            aria-label={isFullscreen ? "Exit fullscreen" : "View fullscreen"}
            onClick={toggleFullscreen}
          >
            {isFullscreen ? <Minimize size={16} aria-hidden="true" /> : <Maximize size={16} aria-hidden="true" />}
          </button>
        )}
      </header>

      <div
        className="portfolio-viewer-pages"
        ref={pagesRef}
        role="region"
        aria-label="Portfolio pages. Swipe horizontally or use the arrow keys to navigate."
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onScroll={handleScroll}
      >
        {children}
      </div>

      <nav className="portfolio-viewer-controls" aria-label="Portfolio page controls">
        <button
          type="button"
          aria-label="Previous page"
          disabled={currentPage === 0}
          onClick={() => goToPage(Math.max(currentPage - 1, 0))}
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <div className="portfolio-page-progress" aria-hidden="true">
          {Array.from({ length: pageCount }, (_, index) => (
            <span className={index === currentPage ? "is-current" : ""} key={index} />
          ))}
        </div>
        <span className="portfolio-page-count" aria-live="polite">
          {String(currentPage + 1).padStart(2, "0")} / {String(pageCount).padStart(2, "0")}
        </span>
        <button
          type="button"
          aria-label="Next page"
          disabled={currentPage === pageCount - 1}
          onClick={() => goToPage(Math.min(currentPage + 1, pageCount - 1))}
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </nav>
      <span className="sr-only" aria-live="polite">{fullscreenMessage}</span>
    </div>
  );
}
