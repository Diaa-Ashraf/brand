import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function shortestAngleDiff(target, current) {
    let diff = (target - current) % (Math.PI * 2);
    if (diff > Math.PI) diff -= Math.PI * 2;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return diff;
}

function safeUrl(url) {
    if (typeof url === 'string' && /^(\/(?!\/)|https?:\/\/|#)/i.test(url)) {
        return url;
    }
    return '#';
}

export function initBoutiquePortal3D() {
    const stage = document.querySelector('[data-boutique-portal-stage]');
    if (!stage || stage.dataset.portalBound === '1') {
        return;
    }
    stage.dataset.portalBound = '1';

    const reduced = prefersReducedMotion();
    const canvasHost = stage.querySelector('[data-boutique-canvas]');
    const fallbackEl = stage.querySelector('[data-showroom-fallback]');
    const fallbackImg = fallbackEl?.querySelector('img') ?? null;
    const avatars = Array.from(stage.querySelectorAll('[data-runway-avatar]'));
    const prevBtn = stage.querySelector('[data-runway-prev]');
    const nextBtn = stage.querySelector('[data-runway-next]');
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

    const models = avatars.map((btn) => ({
        title: btn.dataset.title || '',
        tag: btn.dataset.tag || '',
        pieces: btn.dataset.pieces || '',
        price: btn.dataset.price || '',
        colorHex: btn.dataset.colorHex || '#5E6B3A',
        colorName: btn.dataset.colorName || '',
        image: btn.dataset.image || '',
        url: btn.dataset.url || '#',
    }));

    if (!models.length) {
        return;
    }

    const total = models.length;
    const stepAngle = (Math.PI * 2) / total;
    let activeIdx = 0;

    const syncActiveUI = (rawIdx) => {
        const idx = ((rawIdx % total) + total) % total;
        activeIdx = idx;
        const activeModel = models[idx];

        avatars.forEach((avatar, i) => {
            const active = i === idx;
            avatar.dataset.active = active ? '1' : '0';
            avatar.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        if (tagEl) tagEl.textContent = activeModel.tag;
        if (titleEl) titleEl.textContent = activeModel.title;
        if (piecesEl) piecesEl.textContent = activeModel.pieces;
        if (priceEl) priceEl.textContent = activeModel.price;
        const resolvedUrl = safeUrl(activeModel.url);
        if (linkEl) linkEl.setAttribute('href', resolvedUrl);
        if (counterEl) {
            counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
        }

        if (stickyDot) stickyDot.style.backgroundColor = activeModel.colorHex;
        if (stickyTitle) stickyTitle.textContent = activeModel.title;
        if (stickyColorName) stickyColorName.textContent = activeModel.colorName;
        if (stickyPrice) stickyPrice.textContent = activeModel.price;
        if (stickyBuyLink) stickyBuyLink.setAttribute('href', resolvedUrl);

        if (fallbackImg && fallbackEl && !fallbackEl.classList.contains('hidden')) {
            if (activeModel.image) fallbackImg.src = activeModel.image;
            fallbackImg.alt = activeModel.title;
        }
    };

    syncActiveUI(0);

    // Fallback UI-only handler if WebGL is absent or fails
    const bindSimpleUiFallback = () => {
        if (canvasHost) {
            canvasHost.classList.add('hidden');
            canvasHost.classList.remove('showroom-3d-viewport');
        }
        avatars.forEach((btn, i) => {
            btn.addEventListener('click', () => syncActiveUI(i));
        });
        prevBtn?.addEventListener('click', () => syncActiveUI(activeIdx - 1));
        nextBtn?.addEventListener('click', () => syncActiveUI(activeIdx + 1));
    };

    if (!canvasHost || canvasHost.dataset.canvasBound === '1') {
        bindSimpleUiFallback();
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
        bindSimpleUiFallback();
        return;
    }

    canvasHost.dataset.canvasBound = '1';
    if (fallbackEl) {
        fallbackEl.classList.add('hidden');
    }

    const scene = new THREE.Scene();
    const w0 = Math.max(canvasHost.clientWidth, 1);
    const h0 = Math.max(canvasHost.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(40, w0 / h0, 0.1, 60);
    let baseCamZ = w0 < 640 ? 7.15 : 6.25;
    camera.position.set(0, 0.45, baseCamZ);
    camera.lookAt(0, 0.05, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w0, h0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.className = 'w-full h-full block';
    renderer.domElement.setAttribute('aria-label', 'صالة عرض سَديم ثلاثية الأبعاد — اسحب للتدوير');
    canvasHost.innerHTML = '';
    canvasHost.appendChild(renderer.domElement);

    // Warm Luxury Gallery Lighting
    scene.add(new THREE.AmbientLight(0xf6f0e6, 1.3));

    const keyLight = new THREE.DirectionalLight(0xfff4e4, 1.9);
    keyLight.position.set(2.5, 5.5, 6.0);
    scene.add(keyLight);

    const overheadSpot = new THREE.PointLight(0xd9b98c, 2.8, 16);
    overheadSpot.position.set(0, 3.2, 2.2);
    scene.add(overheadSpot);

    const terracottaRim = new THREE.PointLight(0xb5502f, 2.3, 16);
    terracottaRim.position.set(-4.2, 1.0, 2.5);
    scene.add(terracottaRim);

    const oliveRim = new THREE.PointLight(0x5e6b3a, 1.4, 16);
    oliveRim.position.set(4.2, 0.5, -2.0);
    scene.add(oliveRim);

    // Architectural Boutique Showroom Group
    const showroomGroup = new THREE.Group();
    scene.add(showroomGroup);

    const sharedGeos = [];
    const sharedMats = [];
    const loadedTextures = [];

    const trackGeo = (g) => {
        sharedGeos.push(g);
        return g;
    };
    const trackMat = (m) => {
        sharedMats.push(m);
        return m;
    };

    // Marble Espresso Catwalk Floor + Glowing Brass & Terracotta Rings
    const pedestalGeo = trackGeo(new THREE.CylinderGeometry(3.45, 3.65, 0.26, 64));
    const pedestalMat = trackMat(new THREE.MeshStandardMaterial({
        color: 0x1f1b19,
        roughness: 0.24,
        metalness: 0.22,
    }));
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.set(0, -1.55, 0);
    showroomGroup.add(pedestal);

    const centerDiscGeo = trackGeo(new THREE.CylinderGeometry(2.25, 2.25, 0.04, 48));
    const centerDiscMat = trackMat(new THREE.MeshStandardMaterial({
        color: 0x2a2421,
        roughness: 0.16,
        metalness: 0.35,
    }));
    const centerDisc = new THREE.Mesh(centerDiscGeo, centerDiscMat);
    centerDisc.position.set(0, -1.42, 0);
    showroomGroup.add(centerDisc);

    const brassMat = trackMat(new THREE.MeshStandardMaterial({
        color: 0xd9b98c,
        roughness: 0.24,
        metalness: 0.72,
    }));

    const outerFloorRingGeo = trackGeo(new THREE.TorusGeometry(3.48, 0.045, 16, 96));
    const outerFloorRing = new THREE.Mesh(outerFloorRingGeo, brassMat);
    outerFloorRing.rotation.x = Math.PI * 0.5;
    outerFloorRing.position.y = -1.41;
    showroomGroup.add(outerFloorRing);

    const innerFloorRingGeo = trackGeo(new THREE.TorusGeometry(2.3, 0.025, 12, 80));
    const terracottaMat = trackMat(new THREE.MeshStandardMaterial({
        color: 0xb5502f,
        roughness: 0.32,
        metalness: 0.4,
        emissive: 0x3f1509,
        emissiveIntensity: 0.35,
    }));
    const innerFloorRing = new THREE.Mesh(innerFloorRingGeo, terracottaMat);
    innerFloorRing.rotation.x = Math.PI * 0.5;
    innerFloorRing.position.y = -1.41;
    showroomGroup.add(innerFloorRing);

    // Overhead Gallery Halo Ring + 4 Fluted Rear Perimeter Pillars
    const topRingGeo = trackGeo(new THREE.TorusGeometry(3.4, 0.042, 16, 96));
    const topRing = new THREE.Mesh(topRingGeo, brassMat);
    topRing.rotation.x = Math.PI * 0.5;
    topRing.position.y = 2.02;
    showroomGroup.add(topRing);

    const pillarGeo = trackGeo(new THREE.CylinderGeometry(0.085, 0.1, 3.44, 16));
    const pillarMat = trackMat(new THREE.MeshStandardMaterial({
        color: 0x362f2c,
        roughness: 0.45,
        metalness: 0.2,
    }));
    const collarGeo = trackGeo(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 16));

    [Math.PI * 0.66, Math.PI * 0.86, -Math.PI * 0.86, -Math.PI * 0.66].forEach((theta) => {
        const px = Math.sin(theta) * 3.38;
        const pz = Math.cos(theta) * 3.38;
        const col = new THREE.Mesh(pillarGeo, pillarMat);
        col.position.set(px, 0.3, pz);
        showroomGroup.add(col);

        const topCollar = new THREE.Mesh(collarGeo, brassMat);
        topCollar.position.set(px, 1.98, pz);
        showroomGroup.add(topCollar);

        const baseCollar = new THREE.Mesh(collarGeo, brassMat);
        baseCollar.position.set(px, -1.39, pz);
        showroomGroup.add(baseCollar);
    });

    // Warm Floating Atelier Dust Particles
    const dustCount = 55;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i += 1) {
        const a = (i / dustCount) * Math.PI * 2;
        const r = 2.5 + (i % 5) * 0.38;
        dustPositions[i * 3] = Math.sin(a) * r;
        dustPositions[i * 3 + 1] = ((i % 9) - 4) * 0.45;
        dustPositions[i * 3 + 2] = Math.cos(a) * r;
    }
    const dustGeo = trackGeo(new THREE.BufferGeometry());
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = trackMat(new THREE.PointsMaterial({
        color: 0xd9b98c,
        size: 0.055,
        transparent: true,
        opacity: 0.65,
    }));
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    showroomGroup.add(dustPoints);

    // Rotating 5-Model 3D Display Monolith Carousel
    const carouselGroup = new THREE.Group();
    carouselGroup.position.set(0, 0.06, 0);
    showroomGroup.add(carouselGroup);

    const bezelGeo = trackGeo(new THREE.BoxGeometry(1.78, 2.34, 0.11));
    const backingGeo = trackGeo(new THREE.BoxGeometry(1.66, 2.22, 0.12));
    const photoGeo = trackGeo(new THREE.PlaneGeometry(1.66, 2.22));
    const plinthGeo = trackGeo(new THREE.BoxGeometry(1.42, 0.08, 0.3));
    const espressoMat = trackMat(new THREE.MeshStandardMaterial({
        color: 0x262220,
        roughness: 0.55,
        metalness: 0.15,
    }));

    const texLoader = new THREE.TextureLoader();
    const clickableMeshes = [];
    const plinthMats = [];
    const radius = 2.45;

    let isDisposed = false;
    let isPageHidden = false;

    const renderOnce = () => {
        if (isDisposed) return;
        renderer.render(scene, camera);
    };

    models.forEach((model, i) => {
        const angle = i * stepAngle;
        const monolith = new THREE.Group();
        monolith.position.set(Math.sin(angle) * radius, 0, Math.cos(angle) * radius);
        monolith.rotation.y = angle;

        const bezel = new THREE.Mesh(bezelGeo, brassMat);
        bezel.userData.modelIndex = i;
        monolith.add(bezel);
        clickableMeshes.push(bezel);

        const backing = new THREE.Mesh(backingGeo, espressoMat);
        backing.userData.modelIndex = i;
        monolith.add(backing);
        clickableMeshes.push(backing);

        const photoMat = trackMat(new THREE.MeshStandardMaterial({
            color: 0xf6f0e6,
            roughness: 0.36,
            metalness: 0.04,
        }));

        if (model.image) {
            texLoader.load(model.image, (tex) => {
                if (isDisposed) {
                    tex.dispose();
                    return;
                }
                tex.colorSpace = THREE.SRGBColorSpace;
                loadedTextures.push(tex);
                photoMat.map = tex;
                photoMat.color.setHex(0xffffff);
                photoMat.needsUpdate = true;
                if (reduced) {
                    renderOnce();
                }
            });
        }

        const photoPlane = new THREE.Mesh(photoGeo, photoMat);
        photoPlane.position.z = 0.064;
        photoPlane.userData.modelIndex = i;
        monolith.add(photoPlane);
        clickableMeshes.push(photoPlane);

        const plinthMat = trackMat(new THREE.MeshStandardMaterial({
            color: 0x2e2926,
            roughness: 0.35,
            metalness: 0.3,
            emissive: 0xb5502f,
            emissiveIntensity: i === 0 ? 0.45 : 0.05,
        }));
        plinthMats.push(plinthMat);

        const plinth = new THREE.Mesh(plinthGeo, plinthMat);
        plinth.position.set(0, -1.25, 0.04);
        monolith.add(plinth);

        carouselGroup.add(monolith);
    });

    const highlightPlinth = (idx) => {
        plinthMats.forEach((mat, i) => {
            mat.emissiveIntensity = i === idx ? 0.55 : 0.05;
        });
    };

    let currentRotY = 0;
    let targetRotY = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragDistance = 0;
    let userLocked = false;
    let scrollCamOffset = 0;
    let isVisible = true;
    const t0 = performance.now();

    const raycaster = new THREE.Raycaster();
    const ndcPointer = new THREE.Vector2();

    const focusModel = (rawIdx) => {
        const idx = ((rawIdx % total) + total) % total;
        const desired = -idx * stepAngle;
        targetRotY += shortestAngleDiff(desired, targetRotY);
        syncActiveUI(idx);
        highlightPlinth(idx);
        if (reduced) {
            currentRotY = targetRotY;
            carouselGroup.rotation.y = currentRotY;
            renderOnce();
        }
    };

    const avatarHandlers = avatars.map((btn, i) => {
        const handler = () => {
            userLocked = true;
            focusModel(i);
        };
        btn.addEventListener('click', handler);
        return { btn, handler };
    });

    const onPrevClick = () => {
        userLocked = true;
        focusModel(activeIdx - 1);
    };
    const onNextClick = () => {
        userLocked = true;
        focusModel(activeIdx + 1);
    };
    prevBtn?.addEventListener('click', onPrevClick);
    nextBtn?.addEventListener('click', onNextClick);

    const onPointerDown = (e) => {
        isDragging = true;
        userLocked = true;
        dragStartX = e.clientX;
        dragDistance = 0;
        renderer.domElement.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
        if (!isDragging) {
            return;
        }
        const dx = e.clientX - dragStartX;
        dragStartX = e.clientX;
        dragDistance += Math.abs(dx);
        targetRotY += dx * 0.0085;
        if (reduced) {
            currentRotY = targetRotY;
            carouselGroup.rotation.y = currentRotY;
            renderOnce();
        }
    };

    const onPointerUp = (e) => {
        if (!isDragging) {
            return;
        }
        isDragging = false;
        renderer.domElement.releasePointerCapture?.(e.pointerId);

        if (dragDistance < 7) {
            const rect = renderer.domElement.getBoundingClientRect();
            if (rect.width && rect.height) {
                ndcPointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
                ndcPointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
                raycaster.setFromCamera(ndcPointer, camera);
                const hits = raycaster.intersectObjects(clickableMeshes, false);
                const hitIdx = hits[0]?.object?.userData?.modelIndex;
                if (typeof hitIdx === 'number') {
                    if (hitIdx === activeIdx) {
                        const targetUrl = safeUrl(models[activeIdx]?.url);
                        if (targetUrl !== '#') {
                            window.location.href = targetUrl;
                        }
                    } else {
                        focusModel(hitIdx);
                    }
                    return;
                }
            }
        }

        const nearest = ((Math.round(-targetRotY / stepAngle) % total) + total) % total;
        focusModel(nearest);
    };

    const onPointerCancel = () => {
        if (!isDragging) return;
        isDragging = false;
        const nearest = ((Math.round(-targetRotY / stepAngle) % total) + total) % total;
        focusModel(nearest);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerCancel);

    // Desktop Scroll Camera Push & Parallax Wordmark
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const st = ScrollTrigger.create({
            trigger: stage,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.55,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
                scrollCamOffset = self.progress * 0.9;
                if (parallaxWord) {
                    parallaxWord.style.transform = `translate3d(${(self.progress * 6).toFixed(2)}%, ${(-self.progress * 22).toFixed(2)}px, 0)`;
                }
            },
        });

        return () => {
            scrollCamOffset = 0;
            if (parallaxWord) parallaxWord.style.transform = '';
            st.kill();
        };
    });

    const onResize = () => {
        if (isDisposed) return;
        const w = Math.max(canvasHost.clientWidth, 1);
        const h = Math.max(canvasHost.clientHeight, 1);
        baseCamZ = w < 640 ? 7.15 : 6.25;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        if (reduced) {
            camera.position.z = baseCamZ;
            renderOnce();
        }
    };
    window.addEventListener('resize', onResize, { passive: true });

    const observer = new IntersectionObserver(
        (entries) => {
            isVisible = Boolean(entries[0]?.isIntersecting);
            if (isVisible && !isPageHidden && !reduced && !isDisposed && frameId === null) {
                animateShowroom();
            }
        },
        { threshold: 0.05 }
    );
    observer.observe(stage);

    const disposeShowroom = () => {
        if (isDisposed) return;
        isDisposed = true;
        if (frameId !== null) {
            cancelAnimationFrame(frameId);
            frameId = null;
        }
        observer.disconnect();
        mm.revert();
        window.removeEventListener('resize', onResize);
        window.removeEventListener('pagehide', onPageHide);
        window.removeEventListener('pageshow', onPageShow);
        avatarHandlers.forEach(({ btn, handler }) => btn.removeEventListener('click', handler));
        prevBtn?.removeEventListener('click', onPrevClick);
        nextBtn?.removeEventListener('click', onNextClick);
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        renderer.domElement.removeEventListener('pointermove', onPointerMove);
        renderer.domElement.removeEventListener('pointerup', onPointerUp);
        renderer.domElement.removeEventListener('pointercancel', onPointerCancel);
        sharedGeos.forEach((g) => g.dispose());
        sharedMats.forEach((m) => m.dispose());
        loadedTextures.forEach((tex) => tex.dispose());
        renderer.dispose();
    };

    const onPageHide = (e) => {
        if (e.persisted) {
            isPageHidden = true;
            if (frameId !== null) {
                cancelAnimationFrame(frameId);
                frameId = null;
            }
            return;
        }
        disposeShowroom();
    };

    const onPageShow = (e) => {
        if (e.persisted && !isDisposed) {
            isPageHidden = false;
            onResize();
            if (isVisible && !reduced && frameId === null) {
                animateShowroom();
            }
        }
    };

    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('pageshow', onPageShow);

    if (reduced) {
        renderOnce();
        return;
    }

    function animateShowroom() {
        if (!isVisible || isPageHidden || isDisposed) {
            frameId = null;
            return;
        }

        const t = (performance.now() - t0) * 0.001;

        if (!isDragging && !userLocked) {
            targetRotY -= 0.0022;
            const nearest = ((Math.round(-targetRotY / stepAngle) % total) + total) % total;
            if (nearest !== activeIdx) {
                syncActiveUI(nearest);
                highlightPlinth(nearest);
            }
        }

        currentRotY += (targetRotY - currentRotY) * 0.1;
        carouselGroup.rotation.y = currentRotY;
        camera.position.z += ((baseCamZ - scrollCamOffset) - camera.position.z) * 0.08;
        dustPoints.rotation.y = t * 0.06;

        renderer.render(scene, camera);
        frameId = requestAnimationFrame(animateShowroom);
    }

    animateShowroom();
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
