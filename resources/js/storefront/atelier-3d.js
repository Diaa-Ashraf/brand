import * as THREE from 'three';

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
    camera.position.set(0, 0.1, 6.4);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initialWidth, initialHeight);
    renderer.domElement.className = 'w-full h-full block pointer-events-none';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Warm Atelier sculptural group
    const group = new THREE.Group();
    group.position.set(-0.6, 0.1, 0);
    scene.add(group);

    // Studio warm lighting
    scene.add(new THREE.AmbientLight(0xf6f0e6, 1.45));

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.0);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const terracottaRim = new THREE.PointLight(0xb5502f, 2.4, 18);
    terracottaRim.position.set(-4, -2, 3);
    scene.add(terracottaRim);

    const oliveFill = new THREE.PointLight(0x5e6b3a, 1.5, 16);
    oliveFill.position.set(3, -3, -2);
    scene.add(oliveFill);

    // Sculptural silk ribbon (TorusKnot) in terracotta
    const knotGeometry = new THREE.TorusKnotGeometry(1.18, 0.24, 150, 28, 2, 3);
    const knotMaterial = new THREE.MeshStandardMaterial({
        color: 0xb5502f,
        roughness: 0.34,
        metalness: 0.18,
        emissive: 0x3b1508,
        emissiveIntensity: 0.22,
    });
    const sculpture = new THREE.Mesh(knotGeometry, knotMaterial);
    group.add(sculpture);

    // Concentric warm sand & olive atelier rings
    const outerRingGeo = new THREE.TorusGeometry(2.05, 0.028, 16, 100);
    const outerRingMat = new THREE.MeshStandardMaterial({
        color: 0xd9b98c,
        roughness: 0.28,
        metalness: 0.45,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = Math.PI * 0.32;
    outerRing.rotation.y = Math.PI * 0.14;
    group.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(1.68, 0.018, 14, 90);
    const innerRingMat = new THREE.MeshStandardMaterial({
        color: 0x5e6b3a,
        roughness: 0.4,
        metalness: 0.25,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.x = -Math.PI * 0.28;
    innerRing.rotation.z = Math.PI * 0.2;
    group.add(innerRing);

    // Floating warm geometric beads
    const beads = [];
    const beadGeo = new THREE.IcosahedronGeometry(0.085, 1);
    const beadPalette = [0xd9b98c, 0xb5502f, 0x5e6b3a, 0xefe7da];

    for (let i = 0; i < 16; i += 1) {
        const mat = new THREE.MeshStandardMaterial({
            color: beadPalette[i % beadPalette.length],
            roughness: 0.35,
            metalness: 0.2,
        });
        const mesh = new THREE.Mesh(beadGeo, mat);
        const angle = (i / 16) * Math.PI * 2;
        const radius = 2.1 + (i % 3) * 0.48;
        mesh.position.set(
            Math.cos(angle) * radius,
            Math.sin(angle * 1.4) * 1.35,
            ((i % 4) - 1.5) * 0.55
        );
        mesh.userData = {
            baseY: mesh.position.y,
            speed: 0.5 + (i % 5) * 0.15,
            phase: i * 0.7,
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
        knotGeometry.dispose();
        knotMaterial.dispose();
        outerRingGeo.dispose();
        outerRingMat.dispose();
        innerRingGeo.dispose();
        innerRingMat.dispose();
        beadGeo.dispose();
        beads.forEach((b) => b.material.dispose());
        renderer.dispose();
    };
    window.addEventListener('pagehide', disposeScene, { once: true });

    function animate() {
        if (!isVisible) {
            frameId = null;
            return;
        }

        const t = (performance.now() - startTime) * 0.001;
        smoothX += (pointerX - smoothX) * 0.06;
        smoothY += (pointerY - smoothY) * 0.06;
        const scrollFactor = Math.min(window.scrollY / 900, 1);

        sculpture.rotation.y = t * 0.22 + smoothX * 0.45 + scrollFactor * 0.6;
        sculpture.rotation.x = t * 0.12 - smoothY * 0.35;

        outerRing.rotation.z = t * 0.14 - smoothX * 0.2;
        innerRing.rotation.y = -t * 0.18 + smoothY * 0.25;

        group.position.y = Math.sin(t * 0.7) * 0.08 - scrollFactor * 0.25;

        beads.forEach((bead) => {
            bead.position.y = bead.userData.baseY + Math.sin(t * bead.userData.speed + bead.userData.phase) * 0.12;
            bead.rotation.x += 0.008;
            bead.rotation.y += 0.01;
        });

        renderer.render(scene, camera);
        frameId = requestAnimationFrame(animate);
    }

    animate();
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
}
