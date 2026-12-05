import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function initHeroGarment3D() {
    const stage = document.querySelector('[data-hero-garment-stage]');
    const container = stage?.querySelector('[data-hero-garment-canvas]');
    if (!stage || !container || container.dataset.canvasBound === '1') {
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
    const reduced = prefersReducedMotion();
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;

    const scene = new THREE.Scene();
    const initialWidth = Math.max(container.clientWidth, 280);
    const initialHeight = Math.max(container.clientHeight, 320);
    const camera = new THREE.PerspectiveCamera(36, initialWidth / initialHeight, 0.1, 100);
    camera.position.set(0, 0.12, 4.95);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(initialWidth, initialHeight);
    renderer.domElement.className = 'w-full h-full block pointer-events-none';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Warm studio directional & rim lights
    scene.add(new THREE.AmbientLight(0xf6f0e6, 1.35));

    const keyLight = new THREE.DirectionalLight(0xfff4e4, 2.0);
    keyLight.position.set(3.5, 4.5, 4.5);
    scene.add(keyLight);

    const warmRim = new THREE.PointLight(0xd9b98c, 2.0, 14);
    warmRim.position.set(-3.2, 2.2, -3.0);
    scene.add(warmRim);

    const terracottaFill = new THREE.PointLight(0xb5502f, 1.5, 14);
    terracottaFill.position.set(-3.0, -1.8, 2.8);
    scene.add(terracottaFill);

    // Sculptural Headless Mannequin + Tailored Jacket Group
    const garmentGroup = new THREE.Group();
    garmentGroup.position.set(0, 0.08, 0);
    scene.add(garmentGroup);

    const targetColor = new THREE.Color(0xb5502f);
    const garmentMaterial = new THREE.MeshStandardMaterial({
        color: targetColor.clone(),
        roughness: 0.52,
        metalness: 0.08,
    });

    const hemMaterial = new THREE.MeshStandardMaterial({
        color: targetColor.clone(),
        roughness: 0.56,
        metalness: 0.06,
        side: THREE.DoubleSide,
    });

    const shirtMaterial = new THREE.MeshStandardMaterial({
        color: 0xf6f0e6,
        roughness: 0.62,
        metalness: 0.04,
    });

    const trimMaterial = new THREE.MeshStandardMaterial({
        color: 0xd9b98c,
        roughness: 0.3,
        metalness: 0.55,
    });

    const standMaterial = new THREE.MeshStandardMaterial({
        color: 0x3b3532,
        roughness: 0.45,
        metalness: 0.4,
    });

    // 1. Headless Atelier Tailor Bust (Neck stem, brass cap, stand rod, inner ivory tee)
    const neckCap = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.055, 20), trimMaterial);
    neckCap.position.set(0, 1.13, -0.02);
    garmentGroup.add(neckCap);

    const neckStem = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.19, 0.28, 20), shirtMaterial);
    neckStem.position.set(0, 0.98, -0.02);
    garmentGroup.add(neckStem);

    const innerShirt = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.34, 1.46, 22), shirtMaterial);
    innerShirt.scale.set(1.02, 1, 0.64);
    innerShirt.position.set(0, 0.08, 0.04);
    garmentGroup.add(innerShirt);

    const standRod = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.85, 14), standMaterial);
    standRod.position.set(0, -1.28, 0);
    garmentGroup.add(standRod);

    const standBase = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 0.05, 24), standMaterial);
    standBase.position.set(0, -1.68, 0);
    garmentGroup.add(standBase);

    // 2. Tailored Jacket Front & Back Panels (open collar exposing shirt underneath)
    const jacketBack = new THREE.Mesh(new THREE.CylinderGeometry(0.49, 0.46, 1.48, 28, 8, false, Math.PI * 0.22, Math.PI * 1.56), garmentMaterial);
    jacketBack.scale.set(1.14, 1, 0.72);
    jacketBack.rotation.y = Math.PI * 0.22;
    jacketBack.position.set(0, 0.04, 0);
    garmentGroup.add(jacketBack);

    const frontPanelGeo = new THREE.BoxGeometry(0.38, 1.46, 0.14);
    const leftFront = new THREE.Mesh(frontPanelGeo, garmentMaterial);
    leftFront.position.set(0.24, 0.04, 0.24);
    leftFront.rotation.y = 0.2;
    garmentGroup.add(leftFront);

    const rightFront = new THREE.Mesh(frontPanelGeo, garmentMaterial);
    rightFront.position.set(-0.24, 0.04, 0.24);
    rightFront.rotation.y = -0.2;
    garmentGroup.add(rightFront);

    // Center placket & 5 Brass Atelier Buttons
    const placket = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.24, 0.05), garmentMaterial);
    placket.position.set(0.02, -0.06, 0.31);
    garmentGroup.add(placket);

    const buttonGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.026, 14);
    for (let i = 0; i < 5; i += 1) {
        const btn = new THREE.Mesh(buttonGeo, trimMaterial);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(0.02, 0.42 - i * 0.24, 0.34);
        garmentGroup.add(btn);
    }

    // Collar Band & Notched Lapels
    const collarBand = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.055, 10, 28, Math.PI * 1.45), garmentMaterial);
    collarBand.position.set(0, 0.84, -0.02);
    collarBand.rotation.x = Math.PI * 0.48;
    collarBand.rotation.z = -Math.PI * 0.72;
    garmentGroup.add(collarBand);

    const lapelGeo = new THREE.BoxGeometry(0.14, 0.5, 0.045);
    const leftLapel = new THREE.Mesh(lapelGeo, garmentMaterial);
    leftLapel.position.set(0.16, 0.58, 0.3);
    leftLapel.rotation.set(-0.1, -0.18, 0.22);
    garmentGroup.add(leftLapel);

    const rightLapel = new THREE.Mesh(lapelGeo, garmentMaterial);
    rightLapel.position.set(-0.16, 0.58, 0.3);
    rightLapel.rotation.set(-0.1, 0.18, -0.22);
    garmentGroup.add(rightLapel);

    // Two Structured Chest Pockets
    const pocketGeo = new THREE.BoxGeometry(0.2, 0.22, 0.04);
    const leftPocket = new THREE.Mesh(pocketGeo, garmentMaterial);
    leftPocket.position.set(0.29, 0.18, 0.31);
    leftPocket.rotation.y = 0.24;
    garmentGroup.add(leftPocket);

    const rightPocket = new THREE.Mesh(pocketGeo, garmentMaterial);
    rightPocket.position.set(-0.29, 0.18, 0.31);
    rightPocket.rotation.y = -0.24;
    garmentGroup.add(rightPocket);

    // Shoulders, Tailored Sleeves & Folded Cuffs
    const shoulderGeo = new THREE.SphereGeometry(0.2, 14, 12);
    const sleeveGeo = new THREE.CylinderGeometry(0.17, 0.13, 1.24, 16);
    const cuffGeo = new THREE.CylinderGeometry(0.142, 0.138, 0.11, 16);

    const leftShoulder = new THREE.Mesh(shoulderGeo, garmentMaterial);
    leftShoulder.position.set(0.56, 0.62, -0.02);
    garmentGroup.add(leftShoulder);

    const leftSleeve = new THREE.Mesh(sleeveGeo, garmentMaterial);
    leftSleeve.position.set(0.71, 0.04, 0.02);
    leftSleeve.rotation.set(-0.08, 0, 0.23);
    garmentGroup.add(leftSleeve);

    const leftCuff = new THREE.Mesh(cuffGeo, trimMaterial);
    leftCuff.position.set(0.84, -0.53, 0.07);
    leftCuff.rotation.set(-0.08, 0, 0.23);
    garmentGroup.add(leftCuff);

    const rightShoulder = new THREE.Mesh(shoulderGeo, garmentMaterial);
    rightShoulder.position.set(-0.56, 0.62, -0.02);
    garmentGroup.add(rightShoulder);

    const rightSleeve = new THREE.Mesh(sleeveGeo, garmentMaterial);
    rightSleeve.position.set(-0.71, 0.04, 0.02);
    rightSleeve.rotation.set(-0.08, 0, -0.23);
    garmentGroup.add(rightSleeve);

    const rightCuff = new THREE.Mesh(cuffGeo, trimMaterial);
    rightCuff.position.set(-0.84, -0.53, 0.07);
    rightCuff.rotation.set(-0.08, 0, -0.23);
    garmentGroup.add(rightCuff);

    // Back Yoke, Center Pleat Seam & Waist Tabs (visible at 180° back angle)
    const backYoke = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.24, 0.05), garmentMaterial);
    backYoke.position.set(0, 0.56, -0.34);
    garmentGroup.add(backYoke);

    const backSeam = new THREE.Mesh(new THREE.BoxGeometry(0.032, 1.08, 0.04), trimMaterial);
    backSeam.position.set(0, -0.1, -0.35);
    garmentGroup.add(backSeam);

    const tabGeo = new THREE.BoxGeometry(0.16, 0.06, 0.04);
    const leftTab = new THREE.Mesh(tabGeo, trimMaterial);
    leftTab.position.set(0.32, -0.42, -0.32);
    garmentGroup.add(leftTab);

    const rightTab = new THREE.Mesh(tabGeo, trimMaterial);
    rightTab.position.set(-0.32, -0.42, -0.32);
    garmentGroup.add(rightTab);

    // Gentle Wind-Rippling Jacket Hem Skirt
    const hemGeo = new THREE.CylinderGeometry(0.47, 0.51, 0.34, 28, 5, true, Math.PI * 0.16, Math.PI * 1.68);
    const hemMesh = new THREE.Mesh(hemGeo, hemMaterial);
    hemMesh.scale.set(1.14, 1, 0.72);
    hemMesh.rotation.y = Math.PI * 0.16;
    hemMesh.position.set(0, -0.78, 0);
    garmentGroup.add(hemMesh);

    const hemAttr = hemGeo.attributes.position;
    const hemBase = Float32Array.from(hemAttr.array);

    // Angle & Swatch DOM hooks
    const anglePanels = Array.from(stage.querySelectorAll('[data-garment-angle]'));
    const angleBtns = Array.from(stage.querySelectorAll('[data-garment-angle-btn]'));
    const angleBadge = stage.querySelector('[data-garment-angle-badge]');
    const parallaxWord = stage.querySelector('[data-hero-parallax-word]');
    const swatches = Array.from(stage.querySelectorAll('[data-garment-swatch]'));
    const stickyDot = document.querySelector('[data-sticky-color-dot]');
    const stickyName = document.querySelector('[data-sticky-color-name]');

    const angleMeta = [
        { deg: 0, label: 'الواجهة والخامة · 0°', hex: '#B5502F', colorName: 'تيراكوتا' },
        { deg: Math.PI * 0.5, label: 'قصّة الأكتاف · 90°', hex: '#5E6B3A', colorName: 'زيتوني' },
        { deg: Math.PI, label: 'خياطة الظهر · 180°', hex: '#D9B98C', colorName: 'رملي كتان' },
        { deg: Math.PI * 1.62, label: 'الياقة والأزرار · 290°', hex: '#262220', colorName: 'إسبريسو' },
    ];

    let activeAngleIdx = 0;
    let userLockedColor = false;
    let scrollRotY = 0;
    let manualRotY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let isVisible = true;
    const startTime = performance.now();

    const syncStickyColor = (hex, name) => {
        if (stickyDot) {
            stickyDot.style.backgroundColor = hex;
        }
        if (stickyName && name) {
            stickyName.textContent = name;
        }
    };

    const setGarmentColor = (hex, name, immediate = false) => {
        const nextColor = new THREE.Color(hex);
        syncStickyColor(hex, name);

        if (immediate || reduced) {
            garmentMaterial.color.copy(nextColor);
            hemMaterial.color.copy(nextColor);
            if (reduced) {
                renderer.render(scene, camera);
            }
            return;
        }

        gsap.to(garmentMaterial.color, {
            r: nextColor.r,
            g: nextColor.g,
            b: nextColor.b,
            duration: 0.35,
            ease: 'power2.out',
            overwrite: 'auto',
            onUpdate: () => {
                hemMaterial.color.copy(garmentMaterial.color);
            },
        });
    };

    const activateAngle = (rawIdx) => {
        const idx = Math.max(0, Math.min(angleMeta.length - 1, rawIdx));
        activeAngleIdx = idx;

        anglePanels.forEach((panel, i) => {
            const active = i === idx;
            panel.dataset.active = active ? '1' : '0';
            panel.setAttribute('aria-hidden', active ? 'false' : 'true');
        });

        angleBtns.forEach((btn, i) => {
            const active = i === idx;
            btn.dataset.active = active ? '1' : '0';
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        if (angleBadge) {
            angleBadge.textContent = angleMeta[idx].label;
        }

        if (!userLockedColor) {
            const meta = angleMeta[idx];
            setGarmentColor(meta.hex, meta.colorName);
            swatches.forEach((sw) => {
                const match = (sw.dataset.colorHex || '').toUpperCase() === meta.hex.toUpperCase();
                sw.dataset.active = match ? '1' : '0';
                sw.setAttribute('aria-pressed', match ? 'true' : 'false');
            });
        }
    };

    activateAngle(0);

    // Interactive Swatch Clicks (Instant Color Lock)
    swatches.forEach((swatch) => {
        swatch.addEventListener('click', () => {
            const hex = swatch.dataset.colorHex || '#B5502F';
            const colorName = swatch.dataset.colorName || 'تيراكوتا';
            userLockedColor = true;
            swatches.forEach((btn) => {
                const active = btn === swatch;
                btn.dataset.active = active ? '1' : '0';
                btn.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
            setGarmentColor(hex, colorName);
        });
    });

    // Angle Button Clicks (Smooth Scroll on Pinned Desktop or Direct Rotation on Mobile)
    let desktopTrigger = null;
    angleBtns.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
            if (desktopTrigger) {
                const targetY =
                    desktopTrigger.start +
                    ((idx + 0.08) / angleMeta.length) * (desktopTrigger.end - desktopTrigger.start);
                window.scrollTo({ top: targetY, behavior: 'smooth' });
            } else {
                activateAngle(idx);
                manualRotY = angleMeta[idx].deg;
                if (reduced) {
                    garmentGroup.rotation.y = manualRotY;
                    renderer.render(scene, camera);
                }
            }
        });
    });

    // GSAP MatchMedia for Desktop Pin vs Mobile Lightweight Scrub
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const st = ScrollTrigger.create({
            trigger: stage,
            start: 'top top',
            end: '+=185%',
            pin: true,
            scrub: 0.55,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
                scrollRotY = self.progress * Math.PI * 2;
                const nextIdx = Math.min(angleMeta.length - 1, Math.floor(self.progress * (angleMeta.length - 0.02)));
                if (nextIdx !== activeAngleIdx) {
                    activateAngle(nextIdx);
                }
                if (parallaxWord) {
                    parallaxWord.style.transform = `translate3d(${(self.progress * 10).toFixed(2)}%, ${(-self.progress * 14).toFixed(2)}px, 0)`;
                }
            },
        });
        desktopTrigger = st;

        return () => {
            desktopTrigger = null;
            scrollRotY = 0;
            if (parallaxWord) {
                parallaxWord.style.transform = '';
            }
            st.kill();
        };
    });

    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        const st = ScrollTrigger.create({
            trigger: stage,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.4,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
                scrollRotY = self.progress * Math.PI * 1.4;
                if (parallaxWord) {
                    parallaxWord.style.transform = `translate3d(0, ${(-self.progress * 18).toFixed(2)}px, 0)`;
                }
            },
        });

        return () => {
            scrollRotY = 0;
            if (parallaxWord) {
                parallaxWord.style.transform = '';
            }
            st.kill();
        };
    });

    const onPointerMove = (e) => {
        if (!isVisible || isCoarse || reduced) {
            return;
        }
        pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
        pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
        const w = Math.max(container.clientWidth, 280);
        const h = Math.max(container.clientHeight, 320);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        if (reduced) {
            renderer.render(scene, camera);
        }
    };
    window.addEventListener('resize', onResize, { passive: true });

    const observer = new IntersectionObserver(
        (entries) => {
            isVisible = Boolean(entries[0]?.isIntersecting);
            if (isVisible && !reduced && frameId === null) {
                animate();
            }
        },
        { threshold: 0.05 }
    );
    observer.observe(stage);

    const disposeGarmentScene = () => {
        if (frameId !== null) {
            cancelAnimationFrame(frameId);
            frameId = null;
        }
        observer.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        const disposedGeos = new Set();
        const disposedMats = new Set();
        garmentGroup.traverse((child) => {
            if (child.isMesh) {
                if (child.geometry && !disposedGeos.has(child.geometry)) {
                    child.geometry.dispose();
                    disposedGeos.add(child.geometry);
                }
                if (child.material && !disposedMats.has(child.material)) {
                    child.material.dispose();
                    disposedMats.add(child.material);
                }
            }
        });
        renderer.dispose();
    };
    window.addEventListener('pagehide', disposeGarmentScene, { once: true });

    if (reduced) {
        garmentGroup.rotation.y = 0.16;
        renderer.render(scene, camera);
        return;
    }

    function animate() {
        if (!isVisible) {
            frameId = null;
            return;
        }

        const t = (performance.now() - startTime) * 0.001;
        smoothX += (pointerX - smoothX) * 0.06;
        smoothY += (pointerY - smoothY) * 0.06;

        // Subtle wind wave on jacket lower hem only
        for (let i = 0; i < hemAttr.count; i += 1) {
            const idx = i * 3;
            const bx = hemBase[idx];
            const by = hemBase[idx + 1];
            const bz = hemBase[idx + 2];
            const edgeFactor = Math.max(0, (0.17 - by) / 0.34);
            const ripple = Math.sin(bx * 6.0 + t * 2.1) * 0.018 * edgeFactor;
            hemAttr.array[idx + 2] = bz + ripple + Math.cos(bz * 4.5 + t * 1.5) * 0.008 * edgeFactor;
        }
        hemAttr.needsUpdate = true;

        const targetY = scrollRotY + manualRotY + smoothX * 0.36 + Math.sin(t * 0.65) * 0.06;
        garmentGroup.rotation.y += (targetY - garmentGroup.rotation.y) * 0.12;
        garmentGroup.rotation.x += (-smoothY * 0.14 - garmentGroup.rotation.x) * 0.1;
        garmentGroup.position.y = 0.08 + Math.sin(t * 1.1) * 0.025;

        renderer.render(scene, camera);
        frameId = requestAnimationFrame(animate);
    }

    animate();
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
    initHeroGarment3D();
    initTilt3D();
    initDressingScroll3D();
    initWardrobeDoors3D();
    initFabricCurtain3D();
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
}
