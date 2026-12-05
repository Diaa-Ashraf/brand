import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function initHeroCanvas3D() {
    const container = document.querySelector('[data-hero-canvas-3d]');
    if (!container || prefersReducedMotion() || container.dataset.canvasBound === '1') {
        return;
    }

    if (getComputedStyle(container).display === 'none') {
        return;
    }

    let renderer;
    let frameId = null;

    try {
        renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance',
        });
    } catch {
        return;
    }

    container.dataset.canvasBound = '1';

    const scene = new THREE.Scene();
    const initialWidth = Math.max(container.clientWidth, 320);
    const initialHeight = Math.max(container.clientHeight, 320);
    const camera = new THREE.PerspectiveCamera(42, initialWidth / initialHeight, 0.1, 100);
    camera.position.set(0, 0.15, 6.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initialWidth, initialHeight);
    renderer.domElement.className = 'w-full h-full block pointer-events-none';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Warm Atelier sculptural woven cloth group
    const group = new THREE.Group();
    group.position.set(-0.35, -0.05, -0.2);
    group.rotation.set(-0.24, -0.14, 0.05);
    scene.add(group);

    // Warm studio directional + rim lighting
    scene.add(new THREE.AmbientLight(0xf6f0e6, 1.4));

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.1);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const terracottaRim = new THREE.PointLight(0xb5502f, 2.8, 20);
    terracottaRim.position.set(-4.5, -1.5, 3.2);
    scene.add(terracottaRim);

    const oliveFill = new THREE.PointLight(0x5e6b3a, 1.6, 18);
    oliveFill.position.set(3.5, -3, -1.5);
    scene.add(oliveFill);

    // Undulating 3D Linen Cloth Mesh + Gold Weave Wireframe
    const clothGeo = new THREE.PlaneGeometry(9.4, 5.6, 48, 30);
    const clothMat = new THREE.MeshStandardMaterial({
        color: 0xb5502f,
        roughness: 0.44,
        metalness: 0.14,
        side: THREE.DoubleSide,
        emissive: 0x3a1409,
        emissiveIntensity: 0.24,
    });
    const clothMesh = new THREE.Mesh(clothGeo, clothMat);
    group.add(clothMesh);

    const clothWireMat = new THREE.MeshBasicMaterial({
        color: 0xd9b98c,
        wireframe: true,
        transparent: true,
        opacity: 0.16,
    });
    const clothWireMesh = new THREE.Mesh(clothGeo, clothWireMat);
    clothWireMesh.position.z = 0.02;
    group.add(clothWireMesh);

    // Concentric warm sand & olive atelier rings
    const outerRingGeo = new THREE.TorusGeometry(2.6, 0.024, 16, 100);
    const outerRingMat = new THREE.MeshStandardMaterial({
        color: 0xd9b98c,
        roughness: 0.28,
        metalness: 0.45,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.position.z = 0.6;
    outerRing.rotation.x = Math.PI * 0.36;
    outerRing.rotation.y = Math.PI * 0.14;
    group.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(1.95, 0.016, 14, 90);
    const innerRingMat = new THREE.MeshStandardMaterial({
        color: 0x5e6b3a,
        roughness: 0.4,
        metalness: 0.25,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.position.z = 0.75;
    innerRing.rotation.x = -Math.PI * 0.3;
    innerRing.rotation.z = Math.PI * 0.22;
    group.add(innerRing);

    // Floating warm geometric beads / threads
    const beads = [];
    const beadGeo = new THREE.IcosahedronGeometry(0.075, 1);
    const beadPalette = [0xd9b98c, 0xb5502f, 0x5e6b3a, 0xefe7da];

    for (let i = 0; i < 18; i += 1) {
        const mat = new THREE.MeshStandardMaterial({
            color: beadPalette[i % beadPalette.length],
            roughness: 0.35,
            metalness: 0.2,
        });
        const mesh = new THREE.Mesh(beadGeo, mat);
        const angle = (i / 18) * Math.PI * 2;
        const radius = 2.2 + (i % 4) * 0.55;
        mesh.position.set(
            Math.cos(angle) * radius,
            Math.sin(angle * 1.3) * 1.45,
            0.35 + ((i % 4) - 1.5) * 0.48
        );
        mesh.userData = {
            baseY: mesh.position.y,
            speed: 0.48 + (i % 5) * 0.14,
            phase: i * 0.65,
        };
        group.add(mesh);
        beads.push(mesh);
    }

    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let isVisible = true;
    const startTime = performance.now();

    const onPointerMove = (e) => {
        if (!isVisible) {
            return;
        }
        pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
        pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
        if (getComputedStyle(container).display === 'none') {
            return;
        }
        const w = Math.max(container.clientWidth, 320);
        const h = Math.max(container.clientHeight, 320);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const observer = new IntersectionObserver(
        (entries) => {
            isVisible = Boolean(entries[0]?.isIntersecting);
            if (isVisible && frameId === null) {
                animate();
            }
        },
        { threshold: 0.05 }
    );
    observer.observe(container);

    const disposeScene = () => {
        if (frameId !== null) {
            cancelAnimationFrame(frameId);
            frameId = null;
        }
        observer.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        clothGeo.dispose();
        clothMat.dispose();
        clothWireMat.dispose();
        outerRingGeo.dispose();
        outerRingMat.dispose();
        innerRingGeo.dispose();
        innerRingMat.dispose();
        beadGeo.dispose();
        beads.forEach((b) => b.material.dispose());
        renderer.dispose();
    };
    window.addEventListener('pagehide', disposeScene, { once: true });

    const posAttr = clothGeo.attributes.position;

    function animate() {
        if (!isVisible) {
            frameId = null;
            return;
        }

        const t = (performance.now() - startTime) * 0.001;
        smoothX += (pointerX - smoothX) * 0.06;
        smoothY += (pointerY - smoothY) * 0.06;
        const scrollFactor = Math.min(window.scrollY / 900, 1);

        // Real-time vertex wave cloth simulation
        for (let i = 0; i < posAttr.count; i += 1) {
            const x = posAttr.getX(i);
            const y = posAttr.getY(i);
            const z =
                Math.sin(x * 0.85 + t * 1.1) * 0.32 +
                Math.cos(y * 1.05 + t * 0.82) * 0.2 +
                Math.sin((x - y) * 0.55 + t * 0.65) * 0.12 +
                smoothX * 0.18 * Math.cos(x * 0.45);
            posAttr.setZ(i, z);
        }
        posAttr.needsUpdate = true;
        clothGeo.computeVertexNormals();

        group.rotation.y = -0.14 + smoothX * 0.22 + scrollFactor * 0.35;
        group.rotation.x = -0.24 - smoothY * 0.14;
        group.position.y = -0.05 + Math.sin(t * 0.6) * 0.08 - scrollFactor * 0.2;

        outerRing.rotation.z = t * 0.12 - smoothX * 0.18;
        innerRing.rotation.y = -t * 0.16 + smoothY * 0.22;

        beads.forEach((bead) => {
            bead.position.y = bead.userData.baseY + Math.sin(t * bead.userData.speed + bead.userData.phase) * 0.12;
            bead.rotation.x += 0.007;
            bead.rotation.y += 0.009;
        });

        renderer.render(scene, camera);
        frameId = requestAnimationFrame(animate);
    }

    animate();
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
            const active = i === idx;
            card.dataset.active = active ? '1' : '0';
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
            const total = String(layers.length).padStart(2, '0');
            counterEl.textContent = `${current} / ${total}`;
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
    initHeroCanvas3D();
    initTilt3D();
    initDressingScroll3D();
    initWardrobeDoors3D();
    ScrollTrigger.refresh();
}
