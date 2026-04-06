'use client';
import { useEffect } from 'react';

export default function ScrollObserver() {
    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                }
            });
        }, observerOptions);

        const elements = document.querySelectorAll('.fade-in-section');
        elements.forEach(section => {
            observer.observe(section);
        });

        // Re-observe when DOM changes (mutations) - helpful for client-side routing
        const mutationObserver = new MutationObserver(() => {
            document.querySelectorAll('.fade-in-section:not(.is-visible)').forEach(section => {
                observer.observe(section);
            });
        });

        mutationObserver.observe(document.body, { childList: true, subtree: true });

        return () => {
            observer.disconnect();
            mutationObserver.disconnect();
        };
    }, []);

    return null;
}
