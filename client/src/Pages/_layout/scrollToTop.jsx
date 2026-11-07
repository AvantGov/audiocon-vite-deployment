import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Instantly or smoothly scroll to the top-left of the window
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth", // "smooth" gives it that gentle animated slide
    });
  }, [pathname]); // Runs every single time the URL path changes

  return null; // This component doesn't render any visual UI
}