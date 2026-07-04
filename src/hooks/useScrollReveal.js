import { useEffect } from 'react';

/**
 * Sets up a single IntersectionObserver that watches every element
 * with a [data-reveal] attribute. When an element scrolls into view,
 * the `.is-visible` class is added (triggering the CSS transition).
 *
 * Supports staggered children via the `--reveal-i` CSS variable or
 * a `data-reveal-delay` attribute (in ms).
 *
 * Call once near the root of the app.
 */
export default function useScrollReveal() {
    useEffect(() => {
        const els = () => Array.from(document.querySelectorAll('[data-reveal]:not(.is-visible)'));

        // Fallback: if IntersectionObserver isn't available, show everything.
        if (!('IntersectionObserver' in window)) {
            els().forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const el = entry.target;
                        const delay = el.getAttribute('data-reveal-delay');
                        if (delay) el.style.transitionDelay = `${delay}ms`;
                        el.classList.add('is-visible');
                        observer.unobserve(el);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );

        els().forEach((el) => observer.observe(el));

        // Re-scan shortly after mount / route changes to catch newly rendered nodes.
        const rescan = () => {
            els().forEach((el) => observer.observe(el));
        };
        const mo = new MutationObserver(rescan);
        mo.observe(document.body, { childList: true, subtree: true });

        return () => {
            observer.disconnect();
            mo.disconnect();
        };
    }, []);
}
