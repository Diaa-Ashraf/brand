import './bootstrap';

import Alpine from 'alpinejs';
import gsap from 'gsap';
import { initFashionMotion, registerFashionComponents } from './storefront/fashion';
import { initAtelier3D } from './storefront/atelier-3d';

window.Alpine = Alpine;
window.gsap = gsap;

registerFashionComponents(Alpine);
Alpine.start();

function bootStorefront() {
    initAtelier3D();
    initFashionMotion();

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
        return;
    }

    const staggerTargets = document.querySelectorAll('[data-animate="stagger"]');
    if (staggerTargets.length > 0) {
        gsap.from(staggerTargets, {
            opacity: 0,
            y: 16,
            duration: 0.32,
            stagger: 0.05,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
        });
    }

    const fadeTargets = document.querySelectorAll('[data-animate="fade-up"]');
    if (fadeTargets.length > 0) {
        gsap.from(fadeTargets, {
            opacity: 0,
            y: 14,
            duration: 0.3,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
        });
    }
}

if (document.readyState !== 'loading') {
    bootStorefront();
} else {
    document.addEventListener('DOMContentLoaded', bootStorefront, { once: true });
}
