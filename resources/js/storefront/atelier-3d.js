import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function initBoutiquePortal3D() {
    const stage = document.querySelector('[data-boutique-portal-stage]');
    if (!stage || stage.dataset.portalBound === '1') {
        return;
    }
    stage.dataset.portalBound = '1';

    const reduced = prefersReducedMotion();
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;

    // 1. Feather-Light Three.js Boutique Halo & Floating Golden Dust
    const canvasHost = stage.querySelector('[data-boutique-canvas]');
    if (canvasHost && !reduced && canvasHost.dataset.canvasBound !== '1' && getComputedStyle(canvasHost).display !== 'none') {
        let renderer;
        let frameId = null;

        try {
            renderer = new THREE.WebGLRenderer({
                alpha: true,
                antialias: true,
                powerPreference: 'high-performance',
            });
        } catch {
            renderer = null;
        }

        if (renderer) {
            canvasHost.dataset.canvasBound = '1';
            const scene = new THREE.Scene();
            const w0 = Math.max(canvasHost.clientWidth, 320);
            const h0 = Math.max(canvasHost.clientHeight, 320);
            const camera = new THREE.PerspectiveCamera(42, w0 / h0, 0.1, 80);
            camera.position.set(0, 0.2, 6.6);

            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
            renderer.setSize(w0, h0);
            renderer.domElement.className = 'w-full h-full block pointer-events-none';
            renderer.domElement.setAttribute('aria-hidden', 'true');
            canvasHost.innerHTML = '';
            canvasHost.appendChild(renderer.domElement);

            scene.add(new THREE.AmbientLight(0xf6f0e6, 1.25));
            const warmSpot = new THREE.DirectionalLight(0xd9b98c, 1.8);
            warmSpot.position.set(2, 5, 4);
            scene.add(warmSpot);

            const haloGroup = new THREE.Group();
            scene.add(haloGroup);

            const outerArchGeo = new THREE.TorusGeometry(2.9, 0.016, 12, 84);
            const outerArchMat = new THREE.MeshStandardMaterial({
                color: 0xd9b98c,
                roughness: 0.3,
                metalness: 0.5,
                transparent: true,
                opacity: 0.55,
            });
            const outerArch = new THREE.Mesh(outerArchGeo, outerArchMat);
            outerArch.rotation.x = Math.PI * 0.14;
            haloGroup.add(outerArch);

            const innerArchGeo = new THREE.TorusGeometry(2.35, 0.012, 10, 72);
            const innerArchMat = new THREE.MeshStandardMaterial({
                color: 0xb5502f,
                roughness: 0.35,
                metalness: 0.35,
                transparent: true,
                opacity: 0.45,
            });
            const innerArch = new THREE.Mesh(innerArchGeo, innerArchMat);
            innerArch.rotation.y = Math.PI * 0.16;
            haloGroup.add(innerArch);

            const dustCount = 40;
            const dustPositions = new Float32Array(dustCount * 3);
            for (let i = 0; i < dustCount; i += 1) {
                const angle = (i / dustCount) * Math.PI * 2;
                const radius = 2.0 + (i % 5) * 0.55;
                dustPositions[i * 3] = Math.cos(angle) * radius;
                dustPositions[i * 3 + 1] = ((i % 9) - 4) * 0.52;
                dustPositions[i * 3 + 2] = ((i % 4) - 1.5) * 0.7;
            }
            const dustGeo = new THREE.BufferGeometry();
            dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
            const dustMat = new THREE.PointsMaterial({
                color: 0xd9b98c,
                size: 0.055,
                transparent: true,
                opacity: 0.68,
            });
            const dustPoints = new THREE.Points(dustGeo, dustMat);
            haloGroup.add(dustPoints);

            let pointerX = 0;
            let pointerY = 0;
            let smoothX = 0;
            let smoothY = 0;
            let visible = true;
            const t0 = performance.now();

            const onPointer = (e) => {
                if (!visible || isCoarse) {
                    return;
                }
                pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
                pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
            };
            window.addEventListener('pointermove', onPointer, { passive: true });

            const onResize = () => {
                if (getComputedStyle(canvasHost).display === 'none') {
                    return;
                }
                const w = Math.max(canvasHost.clientWidth, 320);
                const h = Math.max(canvasHost.clientHeight, 320);
                camera.aspect = w / h;
                camera.updateProjectionMatrix();
                renderer.setSize(w, h);
            };
            window.addEventListener('resize', onResize, { passive: true });

            const observer = new IntersectionObserver(
                (entries) => {
                    visible = Boolean(entries[0]?.isIntersecting);
                    if (visible && frameId === null) {
                        animateAtmosphere();
                    }
                },
                { threshold: 0.05 }
            );
            observer.observe(stage);

            const disposeAtmosphere = () => {
                if (frameId !== null) {
                    cancelAnimationFrame(frameId);
                    frameId = null;
                }
                observer.disconnect();
                window.removeEventListener('pointermove', onPointer);
                window.removeEventListener('resize', onResize);
                outerArchGeo.dispose();
                outerArchMat.dispose();
                innerArchGeo.dispose();
                innerArchMat.dispose();
                dustGeo.dispose();
                dustMat.dispose();
                renderer.dispose();
            };
            window.addEventListener('pagehide', disposeAtmosphere, { once: true });

            function animateAtmosphere() {
                if (!visible) {
                    frameId = null;
                    return;
                }
                const t = (performance.now() - t0) * 0.001;
                smoothX += (pointerX - smoothX) * 0.05;
                smoothY += (pointerY - smoothY) * 0.05;

                haloGroup.rotation.y = smoothX * 0.16 + Math.sin(t * 0.3) * 0.08;
                haloGroup.rotation.x = -smoothY * 0.1 + 0.04;
                outerArch.rotation.z = t * 0.08;
                innerArch.rotation.z = -t * 0.1;
                dustPoints.rotation.y = t * 0.05;

                renderer.render(scene, camera);
                frameId = requestAnimationFrame(animateAtmosphere);
            }

            animateAtmosphere();
        }
    }

    // 2. 5-Model Interactive 3D Curved Runway Carousel + Portal Zoom
    const cards = Array.from(stage.querySelectorAll('[data-runway-card]'));
    const avatars = Array.from(stage.querySelectorAll('[data-runway-avatar]'));
    const prevBtn = stage.querySelector('[data-runway-prev]');
    const nextBtn = stage.querySelector('[data-runway-next]');
    const archFrame = stage.querySelector('[data-boutique-arch]');
    const runwayStage = stage.querySelector('[data-runway-stage]');
    const parallaxWord = stage.querySelector('[data-hero-parallax-word]');

    const tagEl = stage.querySelector('[data-portal-outfit-tag]');
    const titleEl = stage.querySelector('[data-portal-outfit-title]');
    const piecesEl = stage.querySelector('[data-portal-outfit-pieces]');
    const priceEl = stage.querySelector('[data-portal-outfit-price]');
    const linkEl = stage.querySelector('[data-portal-outfit-link]');
    const counterEl = stage.querySelector('[data-portal-counter]');

    const stickyDot = document.querySelector('[data-sticky-color-dot]');
    const stickyTitle = document.querySelector('[data-sticky-title]');
    const stickyColorName = document.querySelector('[data-sticky-color-name]');
    const stickyPrice = document.querySelector('[data-sticky-price]');
    const stickyBuyLink = document.querySelector('[data-sticky-buy-link]');

    if (!cards.length) {
        return;
    }

    const total = cards.length;
    const half = Math.floor(total / 2);
    let activeIdx = 0;
    let userPicked = false;

    const layoutCards = (centerIndex) => {
        const idx = ((centerIndex % total) + total) % total;
        activeIdx = idx;

        cards.forEach((card, i) => {
            let rel = i - idx;
            if (rel > half) rel -= total;
            if (rel < -half) rel += total;

            let shiftPct = 0;
            let yPx = 0;
            let zPx = 90;
            let rotY = 0;
            let scale = 1;
            let opacity = 1;
            let zIndex = 30;
            let posAttr = 'center';

            if (rel === -1) {
                shiftPct = -62;
                yPx = 10;
                zPx = -70;
                rotY = 26;
                scale = 0.84;
                opacity = 0.84;
                zIndex = 20;
                posAttr = 'near';
            } else if (rel === 1) {
                shiftPct = 62;
                yPx = 10;
                zPx = -70;
                rotY = -26;
                scale = 0.84;
                opacity = 0.84;
                zIndex = 20;
                posAttr = 'near';
            } else if (rel <= -2) {
                shiftPct = -114;
                yPx = 22;
                zPx = -180;
                rotY = 46;
                scale = 0.68;
                opacity = 0.45;
                zIndex = 10;
                posAttr = 'far';
            } else if (rel >= 2) {
                shiftPct = 114;
                yPx = 22;
                zPx = -180;
                rotY = -46;
                scale = 0.68;
                opacity = 0.45;
                zIndex = 10;
                posAttr = 'far';
            }

            card.dataset.pos = posAttr;
            card.style.transform = `translate3d(calc(-50% + ${shiftPct}%), ${yPx}px, ${zPx}px) rotateY(${rotY}deg) scale(${scale})`;
            card.style.opacity = String(opacity);
            card.style.zIndex = String(zIndex);
            card.setAttribute('aria-current', rel === 0 ? 'true' : 'false');
        });

        avatars.forEach((avatar, i) => {
            const active = i === idx;
            avatar.dataset.active = active ? '1' : '0';
            avatar.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        const activeCard = cards[idx];
        const title = activeCard.dataset.title || '';
        const tag = activeCard.dataset.tag || '';
        const pieces = activeCard.dataset.pieces || '';
        const price = activeCard.dataset.price || '';
        const colorHex = activeCard.dataset.colorHex || '#B5502F';
        const colorName = activeCard.dataset.colorName || '';
        const url = activeCard.getAttribute('href') || '#';

        if (tagEl) tagEl.textContent = tag;
        if (titleEl) titleEl.textContent = title;
        if (piecesEl) piecesEl.textContent = pieces;
        if (priceEl) priceEl.textContent = price;
        if (linkEl) linkEl.setAttribute('href', url);
        if (counterEl) {
            counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
        }

        if (stickyDot) stickyDot.style.backgroundColor = colorHex;
        if (stickyTitle) stickyTitle.textContent = title;
        if (stickyColorName) stickyColorName.textContent = colorName;
        if (stickyPrice) stickyPrice.textContent = price;
        if (stickyBuyLink) stickyBuyLink.setAttribute('href', url);
    };

    layoutCards(0);

    cards.forEach((card, i) => {
        card.addEventListener('click', (e) => {
            if (i !== activeIdx) {
                e.preventDefault();
                userPicked = true;
                layoutCards(i);
            }
        });
    });

    avatars.forEach((avatar, i) => {
        avatar.addEventListener('click', () => {
            userPicked = true;
            layoutCards(i);
        });
    });

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            userPicked = true;
            layoutCards(activeIdx - 1);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            userPicked = true;
            layoutCards(activeIdx + 1);
        });
    }

    // Subtle 3D Mouse Tilt on Runway Stage
    if (runwayStage && !isCoarse && !reduced) {
        runwayStage.addEventListener('pointermove', (e) => {
            const rect = runwayStage.getBoundingClientRect();
            if (!rect.width || !rect.height) {
                return;
            }
            const relX = (e.clientX - rect.left) / rect.width - 0.5;
            const relY = (e.clientY - rect.top) / rect.height - 0.5;
            runwayStage.style.transform = `rotateY(${(relX * 5).toFixed(2)}deg) rotateX(${(-relY * 4).toFixed(2)}deg)`;
        });
        runwayStage.addEventListener('pointerleave', () => {
            runwayStage.style.transform = '';
        });
    }

    // Non-blocking Scroll Portal Zoom + Parallax Wordmark + Runway Advance
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const st = ScrollTrigger.create({
            trigger: stage,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.55,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
                if (archFrame) {
                    archFrame.style.transform = `scale(${(1 + self.progress * 0.055).toFixed(3)})`;
                }
                if (parallaxWord) {
                    parallaxWord.style.transform = `translate3d(${(self.progress * 6).toFixed(2)}%, ${(-self.progress * 20).toFixed(2)}px, 0)`;
                }
                if (!userPicked) {
                    const nextIdx = Math.min(total - 1, Math.floor(self.progress * total * 0.85));
                    if (nextIdx !== activeIdx) {
                        layoutCards(nextIdx);
                    }
                }
            },
        });

        return () => {
            if (archFrame) archFrame.style.transform = '';
            if (parallaxWord) parallaxWord.style.transform = '';
            st.kill();
        };
    });
}

export function initFabricCurtain3D() {
    const stage = document.querySelector('[data-curtain-stage]');
    if (!stage || stage.dataset.curtainBound === '1') {
        return;
    }
    stage.dataset.curtainBound = '1';

    const curtainLeft = stage.querySelector('[data-curtain-left]');
    const curtainRight = stage.querySelector('[data-curtain-right]');
    const curtainOverlay = stage.querySelector('[data-curtain-overlay]');
    const content = stage.querySelector('[data-curtain-content]');
    const toggleBtn = document.querySelector('[data-curtain-toggle]');

    if (!curtainLeft || !curtainRight || !curtainOverlay || !content) {
        return;
    }

    const syncCurtainState = (isOpen) => {
        curtainOverlay.style.pointerEvents = isOpen ? 'none' : 'auto';
        stage.classList.toggle('is-curtain-open', isOpen);
        toggleBtn?.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    };

    if (prefersReducedMotion()) {
        syncCurtainState(true);
        curtainOverlay.style.opacity = '0';
        return;
    }

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: stage,
            start: 'top 78%',
            end: 'center 38%',
            scrub: 0.75,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
                syncCurtainState(self.progress > 0.35);
            },
        },
    });

    tl.fromTo(curtainLeft, { xPercent: 0, scaleX: 1, rotateY: 0 }, { xPercent: -102, scaleX: 0.42, rotateY: 22, ease: 'power2.inOut', duration: 1 }, 0)
        .fromTo(curtainRight, { xPercent: 0, scaleX: 1, rotateY: 0 }, { xPercent: 102, scaleX: 0.42, rotateY: -22, ease: 'power2.inOut', duration: 1 }, 0)
        .fromTo(curtainOverlay, { opacity: 1 }, { opacity: 0.08, ease: 'power2.out', duration: 0.9 }, 0.15)
        .fromTo(content, { scale: 0.94, opacity: 0.35 }, { scale: 1, opacity: 1, ease: 'power2.out', duration: 0.85 }, 0.12);

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const nextOpen = !stage.classList.contains('is-curtain-open');
            syncCurtainState(nextOpen);
            gsap.to(curtainLeft, {
                xPercent: nextOpen ? -102 : 0,
                scaleX: nextOpen ? 0.42 : 1,
                rotateY: nextOpen ? 22 : 0,
                duration: 0.4,
                ease: 'power3.out',
                overwrite: 'auto',
            });
            gsap.to(curtainRight, {
                xPercent: nextOpen ? 102 : 0,
                scaleX: nextOpen ? 0.42 : 1,
                rotateY: nextOpen ? -22 : 0,
                duration: 0.4,
                ease: 'power3.out',
                overwrite: 'auto',
            });
            gsap.to(curtainOverlay, {
                opacity: nextOpen ? 0.08 : 1,
                duration: 0.35,
                ease: 'power2.out',
                overwrite: 'auto',
            });
            gsap.to(content, {
                scale: nextOpen ? 1 : 0.94,
                opacity: nextOpen ? 1 : 0.4,
                duration: 0.35,
                ease: 'power2.out',
                overwrite: 'auto',
            });
        });
    }
}

export function initDressingScroll3D() {
    const stage = document.querySelector('[data-dressing-stage]');
    if (!stage || stage.dataset.dressingBound === '1') {
        return;
    }
    stage.dataset.dressingBound = '1';

    const layers = Array.from(stage.querySelectorAll('[data-dressing-step]'));
    const cards = Array.from(stage.querySelectorAll('[data-dressing-card]'));
    const dots = Array.from(stage.querySelectorAll('[data-dressing-dot]'));
    const progressEl = stage.querySelector('[data-dressing-progress]');
    const counterEl = stage.querySelector('[data-dressing-counter]');

    if (!layers.length) {
        return;
    }

    let activeIndex = 0;
    let desktopTrigger = null;

    const activateStep = (rawIdx) => {
        const idx = Math.max(0, Math.min(layers.length - 1, rawIdx));
        activeIndex = idx;

        layers.forEach((layer, i) => {
            const isActive = i === idx;
            const isPast = i < idx;
            layer.style.opacity = isActive ? '1' : '0';
            layer.style.zIndex = isActive ? '10' : isPast ? '4' : '1';
            layer.style.transform = isActive
                ? 'perspective(1100px) translate3d(0, 0, 0) scale(1) rotateY(0deg)'
                : isPast
                    ? 'perspective(1100px) translate3d(0, -14px, -40px) scale(0.95) rotateY(4deg)'
                    : 'perspective(1100px) translate3d(0, 18px, 30px) scale(1.03) rotateY(-4deg)';
            layer.setAttribute('aria-hidden', isActive ? 'false' : 'true');
        });

        cards.forEach((card, i) => {
            card.dataset.active = i === idx ? '1' : '0';
        });

        dots.forEach((dot, i) => {
            const active = i === idx;
            dot.dataset.active = active ? '1' : '0';
            dot.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        if (progressEl) {
            const ratio = (idx + 1) / layers.length;
            progressEl.style.transform = `scaleX(${ratio.toFixed(3)})`;
        }

        if (counterEl) {
            const current = String(idx + 1).padStart(2, '0');
            const totalCount = String(layers.length).padStart(2, '0');
            counterEl.textContent = `${current} / ${totalCount}`;
        }
    };

    activateStep(0);

    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            if (desktopTrigger) {
                const targetY =
                    desktopTrigger.start +
                    ((idx + 0.08) / layers.length) * (desktopTrigger.end - desktopTrigger.start);
                window.scrollTo({ top: targetY, behavior: 'smooth' });
            } else {
                activateStep(idx);
            }
        });
    });

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const st = ScrollTrigger.create({
            trigger: stage,
            start: 'top top',
            end: '+=210%',
            pin: true,
            scrub: 0.55,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
                const nextStep = Math.min(
                    layers.length - 1,
                    Math.floor(self.progress * (layers.length - 0.02))
                );
                if (nextStep !== activeIndex) {
                    activateStep(nextStep);
                }
            },
        });
        desktopTrigger = st;

        return () => {
            desktopTrigger = null;
            st.kill();
        };
    });
}

export function initWardrobeDoors3D() {
    const stage = document.querySelector('[data-wardrobe-stage]');
    if (!stage || stage.dataset.wardrobeBound === '1') {
        return;
    }
    stage.dataset.wardrobeBound = '1';

    const doorLeft = stage.querySelector('[data-wardrobe-door-left]');
    const doorRight = stage.querySelector('[data-wardrobe-door-right]');
    const doorsOverlay = stage.querySelector('[data-wardrobe-doors-overlay]');
    const interior = stage.querySelector('[data-wardrobe-interior]');
    const rackItems = Array.from(stage.querySelectorAll('[data-wardrobe-rack-item]'));
    const toggleBtn = document.querySelector('[data-wardrobe-toggle]');

    if (!doorLeft || !doorRight || !doorsOverlay || !interior) {
        return;
    }

    if (prefersReducedMotion()) {
        stage.classList.add('is-wardrobe-open');
        doorsOverlay.style.pointerEvents = 'none';
        doorsOverlay.style.opacity = '0';
        toggleBtn?.setAttribute('aria-expanded', 'true');
        return;
    }

    const syncWardrobeState = (isOpen) => {
        doorsOverlay.style.pointerEvents = isOpen ? 'none' : 'auto';
        stage.classList.toggle('is-wardrobe-open', isOpen);
        toggleBtn?.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    };

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: stage,
            start: 'top 76%',
            end: 'center 36%',
            scrub: 0.75,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
                syncWardrobeState(self.progress > 0.35);
            },
        },
    });

    tl.fromTo(doorLeft, { rotateY: 0 }, { rotateY: -106, ease: 'power2.inOut', duration: 1 }, 0)
        .fromTo(doorRight, { rotateY: 0 }, { rotateY: 106, ease: 'power2.inOut', duration: 1 }, 0)
        .fromTo(interior, { scale: 0.93, opacity: 0.35 }, { scale: 1, opacity: 1, ease: 'power2.out', duration: 0.85 }, 0.1);

    if (rackItems.length > 0) {
        tl.fromTo(
            rackItems,
            { y: 28, opacity: 0.45 },
            { y: 0, opacity: 1, stagger: 0.08, ease: 'power2.out', duration: 0.7 },
            0.22
        );
    }

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const nextOpen = !stage.classList.contains('is-wardrobe-open');
            syncWardrobeState(nextOpen);
            gsap.to(doorLeft, {
                rotateY: nextOpen ? -106 : 0,
                duration: 0.4,
                ease: 'power3.out',
                overwrite: 'auto',
            });
            gsap.to(doorRight, {
                rotateY: nextOpen ? 106 : 0,
                duration: 0.4,
                ease: 'power3.out',
                overwrite: 'auto',
            });
            gsap.to(interior, {
                scale: nextOpen ? 1 : 0.94,
                opacity: nextOpen ? 1 : 0.4,
                duration: 0.35,
                ease: 'power2.out',
                overwrite: 'auto',
            });
            if (rackItems.length > 0 && nextOpen) {
                gsap.to(rackItems, {
                    y: 0,
                    opacity: 1,
                    stagger: 0.04,
                    duration: 0.35,
                    ease: 'power2.out',
                    overwrite: 'auto',
                });
            }
        });
    }
}

export function initTilt3D() {
    if (prefersReducedMotion() || window.matchMedia('(pointer: coarse)').matches) {
        return;
    }

    const cards = document.querySelectorAll('[data-tilt-3d]');
    cards.forEach((card) => {
        if (card.dataset.tiltBound === '1') {
            return;
        }
        card.dataset.tiltBound = '1';

        const maxDeg = Number(card.dataset.tiltMax || 7);
        const depthLayers = card.querySelectorAll('[data-depth-z]');
        let rafId = null;
        let resetTimer = null;

        card.addEventListener('pointerenter', () => {
            if (resetTimer) {
                clearTimeout(resetTimer);
                resetTimer = null;
            }
            card.classList.remove('is-tilt-resetting');
        });

        card.addEventListener('pointermove', (e) => {
            if (rafId !== null) {
                cancelAnimationFrame(rafId);
            }
            rafId = requestAnimationFrame(() => {
                card.classList.remove('is-tilt-resetting');
                const rect = card.getBoundingClientRect();
                if (!rect.width || !rect.height) {
                    return;
                }
                const relX = (e.clientX - rect.left) / rect.width;
                const relY = (e.clientY - rect.top) / rect.height;
                const rotY = (relX - 0.5) * (maxDeg * 2);
                const rotX = (0.5 - relY) * (maxDeg * 2);

                card.style.transform = `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
                card.style.setProperty('--glare-x', `${(relX * 100).toFixed(1)}%`);
                card.style.setProperty('--glare-y', `${(relY * 100).toFixed(1)}%`);
                card.style.setProperty('--glare-opacity', '1');

                depthLayers.forEach((layer) => {
                    const z = Number(layer.dataset.depthZ || 24);
                    const shiftX = (relX - 0.5) * (z * 0.25);
                    const shiftY = (relY - 0.5) * (z * 0.25);
                    layer.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, ${z}px)`;
                });
            });
        });

        card.addEventListener('pointerleave', () => {
            if (rafId !== null) {
                cancelAnimationFrame(rafId);
            }
            card.classList.add('is-tilt-resetting');
            card.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            card.style.setProperty('--glare-opacity', '0');
            depthLayers.forEach((layer) => {
                const z = Number(layer.dataset.depthZ || 24);
                layer.style.transform = `translate3d(0px, 0px, ${z}px)`;
            });
            resetTimer = setTimeout(() => {
                card.classList.remove('is-tilt-resetting');
            }, 300);
        });
    });
}

export function initAtelier3D() {
    initBoutiquePortal3D();
    initTilt3D();
    initDressingScroll3D();
    initWardrobeDoors3D();
    initFabricCurtain3D();
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
}
