// depends
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";

export default function ContactFloater() {
  const [footerVisible, setFooterVisible] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const footer = document.getElementById("Footer");
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const hidden = footerVisible || pathname.startsWith("/contact");

  return (
    <Link
      to="/contact/sales"
      aria-label="Contact us"
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : 0}
      className={`fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex h-14 w-14 items-center justify-center
        rounded-full bg-primary-blue-500 shadow-lg hover:bg-primary-blue-600
        transition-all duration-300 ease-in-out
        ${hidden ? "pointer-events-none translate-y-4 opacity-0" : "translate-y-0 opacity-100"}`}
    >
      <img src="/icons/speech-bubble.svg" alt="" className="h-7 w-7" />
    </Link>
  );
}
