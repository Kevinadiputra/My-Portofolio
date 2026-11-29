"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            setIsVisible(window.scrollY > 360);
        };

        window.addEventListener("scroll", toggleVisibility, { passive: true });
        toggleVisibility();

        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    if (!isVisible) return null;

    return (
        <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-md border border-ink/20 bg-secondary text-ink hover:border-accent hover:text-accent flex items-center justify-center transition-colors"
            aria-label="Scroll to top"
        >
            <ArrowUp size={18} />
        </button>
    );
};

export default ScrollToTop;
