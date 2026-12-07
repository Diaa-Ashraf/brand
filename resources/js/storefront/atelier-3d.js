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

function createSculptedMannequin3D(trackGeo, trackMat, initialHex = '#5E6B3A') {
    const group = new THREE.Group();
    const targetColor = new THREE.Color(initialHex || '#5E6B3A');

    const garmentMat = trackMat(
        new THREE.MeshStandardMaterial({
            color: targetColor.clone(),
            roughness: 0.52,
            metalness: 0.08,
        })
    );
    const brassMat = trackMat(
        new THREE.MeshStandardMaterial({
            color: 0xd9b98c,
            roughness: 0.24,
            metalness: 0.74,
        })
    );
    const charcoalMat = trackMat(
        new THREE.MeshStandardMaterial({
            color: 0x262220,
            roughness: 0.42,
            metalness: 0.22,
        })
    );

    // Sculpted tailored torso silhouette via LatheGeometry
    const lathePts = [
        new THREE.Vector2(0.01, -0.78),
        new THREE.Vector2(0.41, -0.76),
        new THREE.Vector2(0.37, -0.52),
        new THREE.Vector2(0.28, -0.2),
        new THREE.Vector2(0.32, 0.04),
        new THREE.Vector2(0.42, 0.3),
        new THREE.Vector2(0.45, 0.5),
        new THREE.Vector2(0.35, 0.64),
        new THREE.Vector2(0.15, 0.73),
        new THREE.Vector2(0.01, 0.74),
    ];
    const torsoGeo = trackGeo(new THREE.LatheGeometry(lathePts, 36));
    const torso = new THREE.Mesh(torsoGeo, garmentMat);
    torso.scale.set(1.08, 1, 0.74);
    group.add(torso);

    // Soft pleated lower drape flare for depth and motion
    const skirtGeo = trackGeo(new THREE.CylinderGeometry(0.37, 0.5, 0.34, 32, 1, true));
    const skirt = new THREE.Mesh(
        skirtGeo,
        trackMat(
            new THREE.MeshStandardMaterial({
                color: targetColor.clone(),
                roughness: 0.58,
                metalness: 0.06,
                side: THREE.DoubleSide,
            })
        )
    );
    skirt.position.y = -0.62;
    skirt.scale.set(1.08, 1, 0.75);
    group.add(skirt);

    // Structured shoulder caps + lapel accent ring
    const shoulderGeo = trackGeo(new THREE.SphereGeometry(0.16, 18, 14));
    [-0.43, 0.43].forEach((xPos) => {
        const cap = new THREE.Mesh(shoulderGeo, garmentMat);
        cap.position.set(xPos, 0.46, 0);
        cap.scale.set(0.95, 0.85, 0.85);
        group.add(cap);
    });

    const beltRingGeo = trackGeo(new THREE.TorusGeometry(0.295, 0.018, 12, 48));
    const beltRing = new THREE.Mesh(beltRingGeo, brassMat);
    beltRing.rotation.x = Math.PI * 0.5;
    beltRing.position.y = -0.2;
    beltRing.scale.set(1.08, 0.76, 1);
    group.add(beltRing);

    const collarGeo = trackGeo(new THREE.TorusGeometry(0.17, 0.022, 12, 36));
    const collar = new THREE.Mesh(collarGeo, brassMat);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.y = 0.73;
    collar.scale.set(1.04, 0.84, 1);
    group.add(collar);

    const neckGeo = trackGeo(new THREE.CylinderGeometry(0.095, 0.12, 0.14, 20));
    const neck = new THREE.Mesh(neckGeo, charcoalMat);
    neck.position.y = 0.8;
    group.add(neck);

    const finialGeo = trackGeo(new THREE.SphereGeometry(0.105, 20, 14));
    const finial = new THREE.Mesh(finialGeo, brassMat);
    finial.position.y = 0.89;
    group.add(finial);

    // Central brass Atelier stand pole + weighted base disc
    const poleGeo = trackGeo(new THREE.CylinderGeometry(0.032, 0.038, 0.48, 16));
    const pole = new THREE.Mesh(poleGeo, brassMat);
    pole.position.y = -0.95;
    group.add(pole);

    const baseDiscGeo = trackGeo(new THREE.CylinderGeometry(0.36, 0.42, 0.06, 32));
    const baseDisc = new THREE.Mesh(baseDiscGeo, charcoalMat);
    baseDisc.position.y = -1.18;
    group.add(baseDisc);

    const setColor = (hex, immediate = false) => {
        try {
            targetColor.set(hex || '#5E6B3A');
            if (immediate) {
                garmentMat.color.copy(targetColor);
                skirt.material.color.copy(targetColor);
            }
        } catch {
            targetColor.set('#5E6B3A');
        }
    };

    const update = (t, lerpFactor = 0.1) => {
        garmentMat.color.lerp(targetColor, lerpFactor);
        skirt.material.color.copy(garmentMat.color);
        const breath = 1 + Math.sin(t * 2.1) * 0.012;
        torso.scale.set(1.08 * breath, 1, 0.74 * breath);
        skirt.rotation.y = Math.sin(t * 1.45) * 0.045;
        group.position.y = Math.sin(t * 1.6) * 0.035;
    };

    return { group, garmentMat, setColor, update };
}

function createCurvedFramePanel(
    trackGeo,
    trackMat,
    { arcRadius = 4.6, arcHeight = 2.24, arcTheta = 0.36, brassMat, espressoMat, photoMat, modelIndex = 0 }
) {
    const group = new THREE.Group();
    const hitMeshes = [];

    const photoGeo = trackGeo(
        new THREE.CylinderGeometry(arcRadius, arcRadius, arcHeight, 26, 1, true, -arcTheta / 2, arcTheta)
    );
    const photoMesh = new THREE.Mesh(photoGeo, photoMat);
    photoMesh.position.z = -arcRadius + 0.05;
    photoMesh.userData.modelIndex = modelIndex;
    group.add(photoMesh);
    hitMeshes.push(photoMesh);

    const bezelGeo = trackGeo(
        new THREE.CylinderGeometry(
            arcRadius - 0.028,
            arcRadius - 0.028,
            arcHeight + 0.1,
            26,
            1,
            true,
            -(arcTheta + 0.04) / 2,
            arcTheta + 0.04
        )
    );
    const doubleBrassMat = trackMat(
        new THREE.MeshStandardMaterial({
            color: brassMat.color,
            roughness: brassMat.roughness,
            metalness: brassMat.metalness,
            side: THREE.DoubleSide,
        })
    );
    const bezelMesh = new THREE.Mesh(bezelGeo, doubleBrassMat);
    bezelMesh.position.z = -arcRadius + 0.05;
    bezelMesh.userData.modelIndex = modelIndex;
    group.add(bezelMesh);
    hitMeshes.push(bezelMesh);

    const backGeo = trackGeo(
        new THREE.CylinderGeometry(
            arcRadius - 0.045,
            arcRadius - 0.045,
            arcHeight + 0.03,
            24,
            1,
            true,
            -(arcTheta + 0.02) / 2,
            arcTheta + 0.02
        )
    );
    const backDoubleMat = trackMat(
        new THREE.MeshStandardMaterial({
            color: espressoMat.color,
            roughness: espressoMat.roughness,
            metalness: espressoMat.metalness,
            side: THREE.DoubleSide,
        })
    );
    const backMesh = new THREE.Mesh(backGeo, backDoubleMat);
    backMesh.position.z = -arcRadius + 0.05;
    backMesh.userData.modelIndex = modelIndex;
    group.add(backMesh);
    hitMeshes.push(backMesh);

    return { group, hitMeshes };
}

function createAtelierBackPlaqueTexture(title, brand, price) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 680;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        return null;
    }

    ctx.fillStyle = '#262220';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#D9B98C';
    ctx.lineWidth = 6;
    ctx.strokeRect(22, 22, canvas.width - 44, canvas.height - 44);
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#D9B98C';
    ctx.font = '700 22px Cairo, sans-serif';
    ctx.fillText('SADEEM ATELIER', canvas.width / 2, 118);

    ctx.fillStyle = '#B5502F';
    ctx.fillRect(canvas.width / 2 - 58, 146, 116, 4);

    ctx.fillStyle = '#EFE7DA';
    ctx.font = '600 20px Cairo, sans-serif';
    ctx.fillText((brand || 'سَديم للأزياء').slice(0, 28), canvas.width / 2, 200);

    // Wrap Arabic title nicely in up to 2 centered lines
    const cleanTitle = (title || 'قطعة أتيليه سَديم').trim();
    const words = cleanTitle.split(/\s+/);
    const lines = [];
    let line = '';
    ctx.font = '700 32px Cairo, sans-serif';
    words.forEach((word) => {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width > 380 && line) {
            lines.push(line);
            line = word;
        } else {
            line = test;
        }
    });
    if (line) lines.push(line);

    ctx.fillStyle = '#FFFFFF';
    lines.slice(0, 2).forEach((ln, idx) => {
        ctx.fillText(ln, canvas.width / 2, 310 + idx * 48);
    });

    if (price) {
        ctx.fillStyle = '#B5502F';
        ctx.fillRect(canvas.width / 2 - 120, 456, 240, 62);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '800 26px Cairo, sans-serif';
        ctx.fillText(price, canvas.width / 2, 496);
    }

    ctx.fillStyle = 'rgba(217, 185, 140, 0.72)';
    ctx.font = '600 18px Cairo, sans-serif';
    ctx.fillText('خامات طبيعية منتقاة · إصدار محدود', canvas.width / 2, 594);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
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

    // Volumetric Studio Spotlight Beams
    const beamGeo = trackGeo(new THREE.ConeGeometry(1.55, 3.8, 28, 1, true));
    const beamMat = trackMat(
        new THREE.MeshBasicMaterial({
            color: 0xd9b98c,
            transparent: true,
            opacity: 0.055,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
        })
    );
    const centerBeam = new THREE.Mesh(beamGeo, beamMat);
    centerBeam.position.set(0, 0.35, 0);
    showroomGroup.add(centerBeam);

    const frontBeam = new THREE.Mesh(beamGeo, beamMat);
    frontBeam.position.set(0, 0.35, 2.35);
    frontBeam.scale.set(0.85, 1, 0.85);
    showroomGroup.add(frontBeam);

    // Central Sculpted Living Mannequin on Showroom Catwalk (positioned beside Look 01 for clear Day-1 framing)
    const mannequin = createSculptedMannequin3D(trackGeo, trackMat, models[0]?.colorHex || '#5E6B3A');
    const mannequinAnchor = new THREE.Group();
    mannequinAnchor.position.set(-1.32, -0.22, 1.82);
    mannequinAnchor.add(mannequin.group);
    showroomGroup.add(mannequinAnchor);

    // Curved 5-Model 3D Display Carousel
    const carouselGroup = new THREE.Group();
    carouselGroup.position.set(0.38, 0.14, -0.25);
    showroomGroup.add(carouselGroup);

    const plinthGeo = trackGeo(new THREE.BoxGeometry(1.42, 0.08, 0.3));
    const espressoMat = trackMat(new THREE.MeshStandardMaterial({
        color: 0x262220,
        roughness: 0.55,
        metalness: 0.15,
    }));

    const texLoader = new THREE.TextureLoader();
    const clickableMeshes = [];
    const plinthMats = [];
    const radius = 2.55;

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

        const curvedPanel = createCurvedFramePanel(trackGeo, trackMat, {
            arcRadius: 4.4,
            arcHeight: 2.22,
            arcTheta: 0.37,
            brassMat,
            espressoMat,
            photoMat,
            modelIndex: i,
        });
        monolith.add(curvedPanel.group);
        clickableMeshes.push(...curvedPanel.hitMeshes);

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

    const swatchButtons = Array.from(stage.querySelectorAll('[data-hero-fabric-swatch]'));
    const camPresetButtons = Array.from(stage.querySelectorAll('[data-hero-cam-preset]'));
    let activeCamPreset = 'gallery';
    let targetCamX = 0;
    let targetCamY = 0.45;
    let targetLookX = 0;
    let targetLookY = 0.05;
    let currentLookX = 0;
    let currentLookY = 0.05;
    let presetZoomDelta = 0;

    const applyCameraPreset = (preset) => {
        activeCamPreset = preset;
        if (preset === 'mannequin') {
            targetCamX = -1.1;
            targetCamY = 0.25;
            targetLookX = -1.32;
            targetLookY = 0.04;
            presetZoomDelta = -2.15;
        } else if (preset === 'runway') {
            targetCamX = 0;
            targetCamY = -0.45;
            targetLookX = 0;
            targetLookY = 0.3;
            presetZoomDelta = -0.45;
        } else {
            targetCamX = 0;
            targetCamY = 0.45;
            targetLookX = 0;
            targetLookY = 0.05;
            presetZoomDelta = 0;
        }
        camPresetButtons.forEach((btn) => {
            const active = btn.dataset.heroCamPreset === preset;
            btn.dataset.active = active ? '1' : '0';
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        if (reduced) {
            camera.position.x = targetCamX;
            camera.position.y = targetCamY;
            camera.position.z = Math.max(3.3, baseCamZ + presetZoomDelta);
            currentLookX = targetLookX;
            currentLookY = targetLookY;
            camera.lookAt(currentLookX, currentLookY, 0);
            renderOnce();
        }
    };

    const camHandlers = camPresetButtons.map((btn) => {
        const handler = () => {
            applyCameraPreset(btn.dataset.heroCamPreset || 'gallery');
        };
        btn.addEventListener('click', handler);
        return { btn, handler };
    });

    const swatchHandlers = swatchButtons.map((btn) => {
        const handler = () => {
            const hex = btn.dataset.hex || '#5E6B3A';
            const name = btn.dataset.name || '';
            mannequin.setColor(hex, reduced);
            swatchButtons.forEach((s) => {
                const active = s === btn;
                s.dataset.active = active ? '1' : '0';
                s.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
            if (stickyDot) stickyDot.style.backgroundColor = hex;
            if (stickyColorName && name) stickyColorName.textContent = name;
            if (reduced) {
                renderOnce();
            }
        };
        btn.addEventListener('click', handler);
        return { btn, handler };
    });

    const focusModel = (rawIdx) => {
        const idx = ((rawIdx % total) + total) % total;
        const desired = -idx * stepAngle;
        targetRotY += shortestAngleDiff(desired, targetRotY);
        syncActiveUI(idx);
        highlightPlinth(idx);
        if (models[idx]?.colorHex) {
            mannequin.setColor(models[idx].colorHex, reduced);
        }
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
        swatchHandlers.forEach(({ btn, handler }) => btn.removeEventListener('click', handler));
        camHandlers.forEach(({ btn, handler }) => btn.removeEventListener('click', handler));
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
                if (models[nearest]?.colorHex) {
                    mannequin.setColor(models[nearest].colorHex);
                }
            }
        }

        currentRotY += (targetRotY - currentRotY) * 0.1;
        carouselGroup.rotation.y = currentRotY;
        mannequin.update(t, 0.08);
        mannequinAnchor.rotation.y = -currentRotY * 0.35 + Math.sin(t * 0.8) * 0.18;

        const desiredCamZ = Math.max(3.3, baseCamZ + presetZoomDelta - scrollCamOffset);
        camera.position.x += (targetCamX - camera.position.x) * 0.08;
        camera.position.z += (desiredCamZ - camera.position.z) * 0.08;
        camera.position.y += (targetCamY - camera.position.y) * 0.08;
        currentLookX += (targetLookX - currentLookX) * 0.08;
        currentLookY += (targetLookY - currentLookY) * 0.08;
        camera.lookAt(currentLookX, currentLookY, 0);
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
                    ? 'perspective(1100px) translate3d(0, -16px, -48px) scale(0.94) rotateY(10deg)'
                    : 'perspective(1100px) translate3d(0, 18px, 34px) scale(1.03) rotateY(-10deg)';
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

export function initProductViewer3D() {
    const viewer = document.querySelector('[data-product-3d-viewer]');
    if (!viewer || viewer.dataset.viewerBound === '1') {
        return;
    }
    viewer.dataset.viewerBound = '1';

    const modeButtons = Array.from(viewer.querySelectorAll('[data-product-3d-mode]'));
    const toggleBtn = viewer.querySelector('[data-product-3d-toggle]');
    const stage2d = viewer.querySelector('[data-product-2d-stage]');
    const stage3d = viewer.querySelector('[data-product-3d-stage]');
    const canvasHost = viewer.querySelector('[data-product-3d-canvas]');
    const zoomInBtn = viewer.querySelector('[data-product-3d-zoom="in"]');
    const zoomOutBtn = viewer.querySelector('[data-product-3d-zoom="out"]');
    const spinBtn = viewer.querySelector('[data-product-3d-spin]');
    const lightBtn = viewer.querySelector('[data-product-3d-light]');
    const lightLabel = lightBtn?.querySelector('[data-product-3d-light-label]');

    if (!stage2d || !stage3d || !canvasHost) {
        return;
    }

    const reduced = prefersReducedMotion();
    const domInitialSrc = viewer.querySelector('[data-product-2d-stage] img')?.getAttribute('src') || '';
    let currentImageUrl = safeUrl(domInitialSrc || viewer.dataset.initialImage || '');
    if (currentImageUrl === '#') {
        currentImageUrl = '';
    }
    let currentColorHex = viewer.dataset.initialColor || '#5E6B3A';

    let loadSeq = 0;
    let activeMode = '2d';
    let isDisposed = false;
    let isPageHidden = false;
    let isVisible = true;
    let isAutoSpin = !reduced;
    let lightingMood = 'warm';
    let frameId = null;
    let renderer = null;
    let scene = null;
    let camera = null;
    let slabGroup = null;
    let mannequinGroup = null;
    let mannequinHelper = null;
    let photoMat = null;
    let activeTex = null;
    let backPlaqueTex = null;
    let ambientLight = null;
    let keyLight = null;
    let brassRim = null;
    let warmFill = null;
    let targetRotY = 0.25;
    let currentRotY = 0.25;
    let targetRotX = 0;
    let currentRotX = 0;
    let targetCamZ = 4.85;
    let currentCamZ = 4.85;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let texLoader = null;
    let observer = null;
    const t0 = performance.now();

    const sharedGeos = [];
    const sharedMats = [];
    const trackGeo = (g) => {
        sharedGeos.push(g);
        return g;
    };
    const trackMat = (m) => {
        sharedMats.push(m);
        return m;
    };

    const renderOnce = () => {
        if (renderer && scene && camera && !isDisposed) {
            renderer.render(scene, camera);
        }
    };

    const applyLightingMood = (mood) => {
        lightingMood = mood;
        if (ambientLight && keyLight && brassRim && warmFill) {
            if (mood === 'evening') {
                ambientLight.color.setHex(0xefe7da);
                ambientLight.intensity = 0.68;
                keyLight.intensity = 1.35;
                brassRim.intensity = 3.6;
                warmFill.intensity = 2.9;
            } else {
                ambientLight.color.setHex(0xf6f0e6);
                ambientLight.intensity = 1.38;
                keyLight.intensity = 1.9;
                brassRim.intensity = 2.4;
                warmFill.intensity = 1.6;
            }
        }
        if (lightBtn) {
            lightBtn.dataset.active = mood === 'evening' ? '1' : '0';
            lightBtn.setAttribute('aria-pressed', mood === 'evening' ? 'true' : 'false');
        }
        if (lightLabel) {
            lightLabel.textContent = mood === 'evening' ? 'إضاءة سهرة' : 'إضاءة نهارية';
        }
        if (reduced && activeMode !== '2d') {
            renderOnce();
        }
    };

    const loadProductTexture = (url) => {
        if (!url || isDisposed || !texLoader || !photoMat) {
            return;
        }
        const seq = ++loadSeq;
        texLoader.load(url, (tex) => {
            if (isDisposed || !photoMat || seq !== loadSeq) {
                tex.dispose();
                return;
            }
            if (activeTex) {
                activeTex.dispose();
            }
            tex.colorSpace = THREE.SRGBColorSpace;
            activeTex = tex;
            photoMat.map = tex;
            photoMat.color.setHex(0xffffff);
            photoMat.needsUpdate = true;
            if (reduced || activeMode === '2d') {
                renderOnce();
            }
        });
    };

    const onResize = () => {
        if (!renderer || !camera || isDisposed || activeMode === '2d') return;
        const w = Math.max(canvasHost.clientWidth, 1);
        const h = Math.max(canvasHost.clientHeight, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        if (reduced) {
            renderOnce();
        }
    };

    const onPointerDown = (e) => {
        isDragging = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        renderer?.domElement.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
        if (!isDragging) return;
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        targetRotY += dx * 0.011;
        targetRotX = Math.max(-0.34, Math.min(0.34, targetRotX + dy * 0.005));
        if (reduced) {
            currentRotY = targetRotY;
            currentRotX = targetRotX;
            if (slabGroup) {
                slabGroup.rotation.y = currentRotY;
                slabGroup.rotation.x = currentRotX;
            }
            if (mannequinGroup) {
                mannequinGroup.rotation.y = currentRotY;
                mannequinGroup.rotation.x = currentRotX * 0.6;
            }
            renderOnce();
        }
    };

    const onPointerUp = (e) => {
        if (!isDragging) return;
        isDragging = false;
        renderer?.domElement.releasePointerCapture?.(e.pointerId);
    };

    function animateProduct() {
        if (!isVisible || isPageHidden || isDisposed || activeMode === '2d' || reduced) {
            frameId = null;
            return;
        }
        const t = (performance.now() - t0) * 0.001;
        if (!isDragging && isAutoSpin) {
            targetRotY += activeMode === 'mannequin' ? 0.0042 : 0.0032;
        }
        currentRotY += (targetRotY - currentRotY) * 0.12;
        currentRotX += (targetRotX - currentRotX) * 0.12;
        currentCamZ += (targetCamZ - currentCamZ) * 0.12;
        if (camera) {
            camera.position.z = currentCamZ;
        }
        if (slabGroup && slabGroup.visible) {
            slabGroup.rotation.y = currentRotY;
            slabGroup.rotation.x = currentRotX;
        }
        if (mannequinGroup && mannequinGroup.visible) {
            mannequinGroup.rotation.y = currentRotY;
            mannequinGroup.rotation.x = currentRotX * 0.6;
            mannequinHelper?.update(t, 0.1);
        }
        renderOnce();
        frameId = requestAnimationFrame(animateProduct);
    }

    const ensureWebGL = () => {
        if (renderer) {
            return true;
        }

        try {
            renderer = new THREE.WebGLRenderer({
                alpha: true,
                antialias: true,
                powerPreference: 'high-performance',
            });
        } catch {
            return false;
        }

        const w0 = Math.max(canvasHost.clientWidth, 1);
        const h0 = Math.max(canvasHost.clientHeight, 1);
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(38, w0 / h0, 0.1, 40);
        camera.position.set(0, 0.1, currentCamZ);

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(w0, h0);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.08;
        renderer.domElement.className = 'w-full h-full block';
        canvasHost.innerHTML = '';
        canvasHost.appendChild(renderer.domElement);

        ambientLight = new THREE.AmbientLight(0xf6f0e6, 1.38);
        scene.add(ambientLight);
        keyLight = new THREE.DirectionalLight(0xfff4e4, 1.9);
        keyLight.position.set(3, 4.5, 5);
        scene.add(keyLight);

        brassRim = new THREE.PointLight(0xd9b98c, 2.4, 14);
        brassRim.position.set(3.5, 2, -2.5);
        scene.add(brassRim);

        warmFill = new THREE.PointLight(0xb5502f, 1.6, 14);
        warmFill.position.set(-3.5, -1.5, 2.5);
        scene.add(warmFill);

        const brassMat = trackMat(
            new THREE.MeshStandardMaterial({
                color: 0xd9b98c,
                roughness: 0.25,
                metalness: 0.68,
            })
        );
        const espressoMat = trackMat(
            new THREE.MeshStandardMaterial({
                color: 0x262220,
                roughness: 0.45,
                metalness: 0.2,
            })
        );

        // Catwalk Floor Pedestal + Overhead Volumetric Beam
        const baseMesh = new THREE.Mesh(
            trackGeo(new THREE.CylinderGeometry(1.65, 1.8, 0.16, 48)),
            espressoMat
        );
        baseMesh.position.set(0, -1.62, 0);
        scene.add(baseMesh);

        const baseRing = new THREE.Mesh(
            trackGeo(new THREE.TorusGeometry(1.68, 0.03, 12, 72)),
            brassMat
        );
        baseRing.rotation.x = Math.PI * 0.5;
        baseRing.position.set(0, -1.53, 0);
        scene.add(baseRing);

        const spotBeam = new THREE.Mesh(
            trackGeo(new THREE.ConeGeometry(1.5, 3.6, 28, 1, true)),
            trackMat(
                new THREE.MeshBasicMaterial({
                    color: 0xd9b98c,
                    transparent: true,
                    opacity: 0.05,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false,
                    side: THREE.DoubleSide,
                })
            )
        );
        spotBeam.position.set(0, 0.22, 0);
        scene.add(spotBeam);

        // Mode 1: Curved 3D Framed Product Slab + Engraved Atelier Back Certificate
        slabGroup = new THREE.Group();
        slabGroup.position.set(0, 0.08, 0);
        slabGroup.rotation.y = currentRotY;
        scene.add(slabGroup);

        photoMat = trackMat(
            new THREE.MeshStandardMaterial({
                color: 0xf6f0e6,
                roughness: 0.36,
                metalness: 0.04,
            })
        );
        const curvedPanel = createCurvedFramePanel(trackGeo, trackMat, {
            arcRadius: 4.5,
            arcHeight: 2.58,
            arcTheta: 0.43,
            brassMat,
            espressoMat,
            photoMat,
            modelIndex: 0,
        });
        slabGroup.add(curvedPanel.group);

        backPlaqueTex = createAtelierBackPlaqueTexture(
            viewer.dataset.productTitle || '',
            viewer.dataset.productBrand || '',
            viewer.dataset.productPrice || ''
        );
        if (backPlaqueTex) {
            const backPlaqueMat = trackMat(
                new THREE.MeshStandardMaterial({
                    map: backPlaqueTex,
                    roughness: 0.35,
                    metalness: 0.14,
                })
            );
            const backPlaque = new THREE.Mesh(
                trackGeo(new THREE.PlaneGeometry(1.78, 2.38)),
                backPlaqueMat
            );
            backPlaque.rotation.y = Math.PI;
            backPlaque.position.z = -0.095;
            slabGroup.add(backPlaque);
        }

        // Mode 2: Interactive Color-Reactive Tailored Mannequin Bust
        mannequinGroup = new THREE.Group();
        mannequinGroup.position.set(0, -0.02, 0);
        mannequinGroup.visible = false;
        scene.add(mannequinGroup);

        mannequinHelper = createSculptedMannequin3D(trackGeo, trackMat, currentColorHex);
        mannequinHelper.group.scale.set(1.36, 1.36, 1.36);
        mannequinGroup.add(mannequinHelper.group);

        const haloRing = new THREE.Mesh(
            trackGeo(new THREE.TorusGeometry(1.05, 0.015, 10, 64)),
            brassMat
        );
        haloRing.rotation.set(Math.PI * 0.42, 0.25, 0);
        haloRing.position.y = 0.05;
        mannequinGroup.add(haloRing);

        texLoader = new THREE.TextureLoader();
        loadProductTexture(currentImageUrl);
        applyLightingMood(lightingMood);

        renderer.domElement.addEventListener('pointerdown', onPointerDown);
        renderer.domElement.addEventListener('pointermove', onPointerMove);
        renderer.domElement.addEventListener('pointerup', onPointerUp);
        renderer.domElement.addEventListener('pointercancel', onPointerUp);
        window.addEventListener('resize', onResize, { passive: true });

        observer = new IntersectionObserver(
            (entries) => {
                isVisible = Boolean(entries[0]?.isIntersecting);
                if (isVisible && activeMode !== '2d' && !isPageHidden && !reduced && frameId === null) {
                    animateProduct();
                }
            },
            { threshold: 0.05 }
        );
        observer.observe(stage3d);

        return true;
    };

    const toggleLabelEl = toggleBtn?.querySelector('[data-product-3d-label]');

    const setMode = (nextMode) => {
        const normalized = nextMode === 'slab' || nextMode === 'mannequin' ? nextMode : '2d';
        if (normalized !== '2d') {
            stage2d.classList.add('hidden');
            stage3d.classList.remove('hidden');
            if (!ensureWebGL()) {
                stage3d.classList.add('hidden');
                stage2d.classList.remove('hidden');
                activeMode = '2d';
                return;
            }
            activeMode = normalized;
            if (slabGroup) slabGroup.visible = normalized === 'slab';
            if (mannequinGroup) mannequinGroup.visible = normalized === 'mannequin';

            requestAnimationFrame(() => {
                onResize();
                if (reduced) {
                    renderOnce();
                } else if (frameId === null) {
                    animateProduct();
                }
            });
        } else {
            activeMode = '2d';
            if (frameId !== null) {
                cancelAnimationFrame(frameId);
                frameId = null;
            }
            stage3d.classList.add('hidden');
            stage2d.classList.remove('hidden');
        }

        modeButtons.forEach((btn) => {
            const modeVal = btn.getAttribute('data-product-3d-mode') || '';
            const active = modeVal === activeMode;
            btn.dataset.active = active ? '1' : '0';
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        if (toggleBtn && modeButtons.length <= 1) {
            toggleBtn.dataset.active = activeMode !== '2d' ? '1' : '0';
            toggleBtn.setAttribute('aria-pressed', activeMode !== '2d' ? 'true' : 'false');
            if (toggleLabelEl) {
                toggleLabelEl.textContent = activeMode !== '2d' ? 'العودة لعرض الصور' : 'معاينة 3D تفاعلية (360°)';
            }
        }
    };

    const modeHandlers = modeButtons.map((btn) => {
        const handler = () => {
            const requested = btn.getAttribute('data-product-3d-mode') || '2d';
            setMode(requested);
        };
        btn.addEventListener('click', handler);
        return { btn, handler };
    });

    const onLegacyToggle = () => {
        if (modeButtons.length > 1) return;
        setMode(activeMode === '2d' ? 'slab' : '2d');
    };
    if (toggleBtn && modeButtons.length <= 1) {
        toggleBtn.addEventListener('click', onLegacyToggle);
    }

    const onZoomIn = () => {
        targetCamZ = Math.max(3.15, targetCamZ - 0.55);
        if (reduced && camera) {
            currentCamZ = targetCamZ;
            camera.position.z = currentCamZ;
            renderOnce();
        }
    };
    const onZoomOut = () => {
        targetCamZ = Math.min(6.3, targetCamZ + 0.55);
        if (reduced && camera) {
            currentCamZ = targetCamZ;
            camera.position.z = currentCamZ;
            renderOnce();
        }
    };
    const onToggleSpin = () => {
        isAutoSpin = !isAutoSpin;
        if (spinBtn) {
            spinBtn.dataset.active = isAutoSpin ? '1' : '0';
            spinBtn.setAttribute('aria-pressed', isAutoSpin ? 'true' : 'false');
        }
    };
    if (spinBtn) {
        spinBtn.dataset.active = isAutoSpin ? '1' : '0';
        spinBtn.setAttribute('aria-pressed', isAutoSpin ? 'true' : 'false');
    }
    const onToggleLight = () => {
        applyLightingMood(lightingMood === 'warm' ? 'evening' : 'warm');
    };

    zoomInBtn?.addEventListener('click', onZoomIn);
    zoomOutBtn?.addEventListener('click', onZoomOut);
    spinBtn?.addEventListener('click', onToggleSpin);
    lightBtn?.addEventListener('click', onToggleLight);

    const onImageChange = (e) => {
        const nextUrl = safeUrl(e.detail?.url || '');
        if (nextUrl === '#' || nextUrl === currentImageUrl) {
            return;
        }
        currentImageUrl = nextUrl;
        if (renderer) {
            loadProductTexture(currentImageUrl);
        }
    };

    const onColorChange = (e) => {
        const hex = e.detail?.hex;
        if (typeof hex === 'string' && hex.trim()) {
            currentColorHex = hex.trim();
            mannequinHelper?.setColor(currentColorHex, reduced);
            if (reduced && activeMode === 'mannequin') {
                renderOnce();
            }
        }
    };

    const disposeProductViewer = () => {
        if (isDisposed) return;
        isDisposed = true;
        if (frameId !== null) {
            cancelAnimationFrame(frameId);
            frameId = null;
        }
        observer?.disconnect();
        modeHandlers.forEach(({ btn, handler }) => btn.removeEventListener('click', handler));
        if (toggleBtn && modeButtons.length <= 1) {
            toggleBtn.removeEventListener('click', onLegacyToggle);
        }
        zoomInBtn?.removeEventListener('click', onZoomIn);
        zoomOutBtn?.removeEventListener('click', onZoomOut);
        spinBtn?.removeEventListener('click', onToggleSpin);
        lightBtn?.removeEventListener('click', onToggleLight);
        window.removeEventListener('sadeem:product-image-change', onImageChange);
        window.removeEventListener('sadeem:product-color-change', onColorChange);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('pagehide', onPageHide);
        window.removeEventListener('pageshow', onPageShow);
        if (renderer) {
            renderer.domElement.removeEventListener('pointerdown', onPointerDown);
            renderer.domElement.removeEventListener('pointermove', onPointerMove);
            renderer.domElement.removeEventListener('pointerup', onPointerUp);
            renderer.domElement.removeEventListener('pointercancel', onPointerUp);
            sharedGeos.forEach((g) => g.dispose());
            sharedMats.forEach((m) => m.dispose());
            activeTex?.dispose();
            backPlaqueTex?.dispose();
            renderer.dispose();
        }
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
        disposeProductViewer();
    };

    const onPageShow = (e) => {
        if (e.persisted && !isDisposed) {
            isPageHidden = false;
            onResize();
            if (activeMode !== '2d' && isVisible && !reduced && frameId === null) {
                animateProduct();
            }
        }
    };

    window.addEventListener('sadeem:product-image-change', onImageChange);
    window.addEventListener('sadeem:product-color-change', onColorChange);
    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('pageshow', onPageShow);

    if (window.location.hash === '#stage-3d') {
        setMode('slab');
    }
}

export function initAmbientAtelierBanner3D() {
    const host = document.querySelector('[data-atelier-banner-3d]');
    if (!host || host.dataset.bannerBound === '1' || prefersReducedMotion()) {
        return;
    }

    if (getComputedStyle(host).display === 'none') {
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

    host.dataset.bannerBound = '1';
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const scene = new THREE.Scene();
    const w0 = Math.max(host.clientWidth, 1);
    const h0 = Math.max(host.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(40, w0 / h0, 0.1, 60);
    camera.position.set(0, 0, 5.8);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w0, h0);
    renderer.domElement.className = 'w-full h-full block pointer-events-none';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xf6f0e6, 1.25));
    const keyLight = new THREE.DirectionalLight(0xd9b98c, 1.8);
    keyLight.position.set(-2, 4, 4);
    scene.add(keyLight);

    const group = new THREE.Group();
    group.position.set(-1.55, 0, 0);
    scene.add(group);

    const ring1Geo = new THREE.TorusGeometry(1.45, 0.028, 14, 80);
    const ring1Mat = new THREE.MeshStandardMaterial({
        color: 0xd9b98c,
        roughness: 0.28,
        metalness: 0.55,
        transparent: true,
        opacity: 0.72,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.25, Math.PI * 0.18, 0);
    group.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(1.1, 0.018, 12, 68);
    const ring2Mat = new THREE.MeshStandardMaterial({
        color: 0xb5502f,
        roughness: 0.35,
        metalness: 0.3,
        transparent: true,
        opacity: 0.65,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.3, -Math.PI * 0.2, 0);
    group.add(ring2);

    const dustCount = 32;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i += 1) {
        const a = (i / dustCount) * Math.PI * 2;
        const r = 1.25 + (i % 4) * 0.45;
        dustPositions[i * 3] = Math.cos(a) * r;
        dustPositions[i * 3 + 1] = ((i % 7) - 3) * 0.35;
        dustPositions[i * 3 + 2] = Math.sin(a) * 0.6;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
        color: 0xd9b98c,
        size: 0.048,
        transparent: true,
        opacity: 0.6,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    group.add(dust);

    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let isVisible = true;
    let isPageHidden = false;
    let isDisposed = false;
    const t0 = performance.now();

    const onPointerMove = (e) => {
        if (!isVisible || isCoarse || isPageHidden) return;
        pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
        pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
        if (isDisposed || getComputedStyle(host).display === 'none') return;
        const w = Math.max(host.clientWidth, 1);
        const h = Math.max(host.clientHeight, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const observer = new IntersectionObserver(
        (entries) => {
            isVisible = Boolean(entries[0]?.isIntersecting);
            if (isVisible && !isPageHidden && !isDisposed && frameId === null) {
                animateBanner();
            }
        },
        { threshold: 0.05 }
    );
    observer.observe(host);

    const disposeBanner = () => {
        if (isDisposed) return;
        isDisposed = true;
        if (frameId !== null) {
            cancelAnimationFrame(frameId);
            frameId = null;
        }
        observer.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('pagehide', onPageHide);
        window.removeEventListener('pageshow', onPageShow);
        ring1Geo.dispose();
        ring1Mat.dispose();
        ring2Geo.dispose();
        ring2Mat.dispose();
        dustGeo.dispose();
        dustMat.dispose();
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
        disposeBanner();
    };

    const onPageShow = (e) => {
        if (e.persisted && !isDisposed) {
            isPageHidden = false;
            onResize();
            if (isVisible && frameId === null) {
                animateBanner();
            }
        }
    };

    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('pageshow', onPageShow);

    function animateBanner() {
        if (!isVisible || isPageHidden || isDisposed) {
            frameId = null;
            return;
        }
        const t = (performance.now() - t0) * 0.001;
        smoothX += (pointerX - smoothX) * 0.05;
        smoothY += (pointerY - smoothY) * 0.05;

        ring1.rotation.z = t * 0.14 + smoothX * 0.25;
        ring2.rotation.z = -t * 0.18 - smoothY * 0.2;
        group.rotation.y = smoothX * 0.18;
        group.rotation.x = -smoothY * 0.12;
        dust.rotation.y = t * 0.08;

        renderer.render(scene, camera);
        frameId = requestAnimationFrame(animateBanner);
    }

    animateBanner();
}

export function initRunwayCoverflow3D() {
    if (prefersReducedMotion() || window.matchMedia('(pointer: coarse)').matches) {
        return;
    }

    const track = document.querySelector('[data-runway-coverflow]');
    if (!track || track.dataset.coverflowBound === '1') {
        return;
    }
    track.dataset.coverflowBound = '1';

    const items = Array.from(track.querySelectorAll('[data-coverflow-item]'));
    if (!items.length) {
        return;
    }

    let rafId = null;
    const updateCoverflow = () => {
        rafId = null;
        const rect = track.getBoundingClientRect();
        if (!rect.width) return;
        const centerX = rect.left + rect.width * 0.5;
        const halfSpan = Math.max(rect.width * 0.54, 1);

        items.forEach((item) => {
            const r = item.getBoundingClientRect();
            const itemCenter = r.left + r.width * 0.5;
            const rawNorm = (itemCenter - centerX) / halfSpan;
            const norm = Math.max(-1, Math.min(1, rawNorm));
            const absN = Math.abs(norm);
            const rotY = -norm * 12;
            const tz = (1 - absN) * 22 - 10;
            const sc = 1 - absN * 0.055;
            item.style.transform = `perspective(1200px) rotateY(${rotY.toFixed(2)}deg) translateZ(${tz.toFixed(1)}px) scale(${sc.toFixed(3)})`;
        });
    };

    const scheduleUpdate = () => {
        if (rafId !== null) return;
        rafId = requestAnimationFrame(updateCoverflow);
    };

    track.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener(
        'pagehide',
        (e) => {
            if (!e.persisted) {
                track.removeEventListener('scroll', scheduleUpdate);
                window.removeEventListener('resize', scheduleUpdate);
                if (rafId !== null) cancelAnimationFrame(rafId);
            }
        },
        { once: true }
    );

    updateCoverflow();
}

export function initShopRunway3D() {
    const stage = document.querySelector('[data-shop-3d-stage]');
    if (!stage || stage.dataset.shopRunwayBound === '1') {
        return;
    }
    stage.dataset.shopRunwayBound = '1';

    const canvasHost = stage.querySelector('[data-shop-3d-canvas]');
    const fallbackEl = stage.querySelector('[data-shop-3d-fallback]');
    const itemEls = Array.from(stage.querySelectorAll('[data-shop-3d-item]'));
    const prevBtn = stage.querySelector('[data-shop-3d-prev]');
    const nextBtn = stage.querySelector('[data-shop-3d-next]');
    const titleEl = stage.querySelector('[data-shop-3d-title]');
    const priceEl = stage.querySelector('[data-shop-3d-price]');
    const linkEl = stage.querySelector('[data-shop-3d-link]');
    const counterEl = stage.querySelector('[data-shop-3d-counter]');

    const items = itemEls.map((el) => ({
        title: el.dataset.title || '',
        price: el.dataset.price || '',
        image: el.dataset.image || '',
        url: el.dataset.url || '#',
    }));

    if (!canvasHost || !items.length) {
        return;
    }

    const reduced = prefersReducedMotion();
    const total = items.length;
    const stepAngle = (Math.PI * 2) / total;
    let activeIdx = 0;

    const syncActiveUI = (rawIdx) => {
        const idx = ((rawIdx % total) + total) % total;
        activeIdx = idx;
        const activeItem = items[idx];

        itemEls.forEach((btn, i) => {
            const active = i === idx;
            btn.dataset.active = active ? '1' : '0';
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        if (titleEl) titleEl.textContent = activeItem.title;
        if (priceEl) priceEl.textContent = activeItem.price;
        if (linkEl) linkEl.setAttribute('href', safeUrl(activeItem.url));
        if (counterEl) {
            counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
        }
        const fallbackImg = fallbackEl?.querySelector('img');
        if (fallbackImg && fallbackEl && !fallbackEl.classList.contains('hidden')) {
            if (activeItem.image) fallbackImg.src = activeItem.image;
            fallbackImg.alt = activeItem.title;
        }
    };
    syncActiveUI(0);

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance',
        });
    } catch {
        itemEls.forEach((btn, i) => btn.addEventListener('click', () => syncActiveUI(i)));
        prevBtn?.addEventListener('click', () => syncActiveUI(activeIdx - 1));
        nextBtn?.addEventListener('click', () => syncActiveUI(activeIdx + 1));
        return;
    }

    if (fallbackEl) fallbackEl.classList.add('hidden');

    const scene = new THREE.Scene();
    const w0 = Math.max(canvasHost.clientWidth, 1);
    const h0 = Math.max(canvasHost.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(39, w0 / h0, 0.1, 45);
    let baseCamZ = w0 < 540 ? 6.8 : 5.75;
    camera.position.set(0, 0.42, baseCamZ);
    camera.lookAt(0, 0.04, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w0, h0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.className = 'w-full h-full block';
    canvasHost.innerHTML = '';
    canvasHost.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xf6f0e6, 1.32));
    const keyLight = new THREE.DirectionalLight(0xfff4e4, 1.85);
    keyLight.position.set(2.5, 5, 5.5);
    scene.add(keyLight);

    const terracottaRim = new THREE.PointLight(0xb5502f, 2.2, 14);
    terracottaRim.position.set(-3.8, 1.2, 2.2);
    scene.add(terracottaRim);

    const brassRim = new THREE.PointLight(0xd9b98c, 2.2, 14);
    brassRim.position.set(3.8, 1.8, -1.5);
    scene.add(brassRim);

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

    const brassMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xd9b98c, roughness: 0.24, metalness: 0.72 }));
    const espressoMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x262220, roughness: 0.5, metalness: 0.18 }));

    const pedestal = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(3.0, 3.2, 0.22, 56)),
        trackMat(new THREE.MeshStandardMaterial({ color: 0x1c1816, roughness: 0.26, metalness: 0.24 }))
    );
    pedestal.position.y = -1.45;
    scene.add(pedestal);

    const haloRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(3.04, 0.036, 14, 84)), brassMat);
    haloRing.rotation.x = Math.PI * 0.5;
    haloRing.position.y = -1.33;
    scene.add(haloRing);

    const centerMannequin = createSculptedMannequin3D(trackGeo, trackMat, '#B5502F');
    const mannequinAnchor = new THREE.Group();
    mannequinAnchor.position.set(-1.18, -0.24, 1.48);
    mannequinAnchor.add(centerMannequin.group);
    scene.add(mannequinAnchor);

    const carouselGroup = new THREE.Group();
    carouselGroup.position.set(0.32, 0.1, -0.22);
    scene.add(carouselGroup);

    const texLoader = new THREE.TextureLoader();
    const clickableMeshes = [];
    let isDisposed = false;
    let isPageHidden = false;
    let isVisible = true;
    let frameId = null;
    const t0 = performance.now();

    const renderOnce = () => {
        if (!isDisposed) renderer.render(scene, camera);
    };

    const panelRadius = 2.18;
    items.forEach((item, i) => {
        const angle = i * stepAngle;
        const slot = new THREE.Group();
        slot.position.set(Math.sin(angle) * panelRadius, 0, Math.cos(angle) * panelRadius);
        slot.rotation.y = angle;

        const photoMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xf6f0e6, roughness: 0.35, metalness: 0.04 }));
        if (item.image) {
            texLoader.load(item.image, (tex) => {
                if (isDisposed) {
                    tex.dispose();
                    return;
                }
                tex.colorSpace = THREE.SRGBColorSpace;
                loadedTextures.push(tex);
                photoMat.map = tex;
                photoMat.color.setHex(0xffffff);
                photoMat.needsUpdate = true;
                if (reduced) renderOnce();
            });
        }

        const curved = createCurvedFramePanel(trackGeo, trackMat, {
            arcRadius: 4.1,
            arcHeight: 1.98,
            arcTheta: 0.35,
            brassMat,
            espressoMat,
            photoMat,
            modelIndex: i,
        });
        slot.add(curved.group);
        clickableMeshes.push(...curved.hitMeshes);
        carouselGroup.add(slot);
    });

    let targetRotY = 0;
    let currentRotY = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragDistance = 0;
    let userLocked = false;
    const paletteCycle = ['#B5502F', '#5E6B3A', '#D9B98C', '#262220', '#C45B38'];
    const raycaster = new THREE.Raycaster();
    const ndcPointer = new THREE.Vector2();

    const focusItem = (rawIdx) => {
        const idx = ((rawIdx % total) + total) % total;
        const desired = -idx * stepAngle;
        targetRotY += shortestAngleDiff(desired, targetRotY);
        syncActiveUI(idx);
        centerMannequin.setColor(paletteCycle[idx % paletteCycle.length], reduced);
        if (reduced) {
            currentRotY = targetRotY;
            carouselGroup.rotation.y = currentRotY;
            renderOnce();
        }
    };

    const itemHandlers = itemEls.map((btn, i) => {
        const handler = () => {
            userLocked = true;
            focusItem(i);
        };
        btn.addEventListener('click', handler);
        return { btn, handler };
    });

    const onPrev = () => {
        userLocked = true;
        focusItem(activeIdx - 1);
    };
    const onNext = () => {
        userLocked = true;
        focusItem(activeIdx + 1);
    };
    prevBtn?.addEventListener('click', onPrev);
    nextBtn?.addEventListener('click', onNext);

    const onPointerDown = (e) => {
        isDragging = true;
        userLocked = true;
        dragStartX = e.clientX;
        dragDistance = 0;
        renderer.domElement.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e) => {
        if (!isDragging) return;
        const dx = e.clientX - dragStartX;
        dragStartX = e.clientX;
        dragDistance += Math.abs(dx);
        targetRotY += dx * 0.009;
        if (reduced) {
            currentRotY = targetRotY;
            carouselGroup.rotation.y = currentRotY;
            renderOnce();
        }
    };
    const onPointerUp = (e) => {
        if (!isDragging) return;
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
                        const targetUrl = safeUrl(items[activeIdx]?.url);
                        if (targetUrl !== '#') window.location.href = targetUrl;
                    } else {
                        focusItem(hitIdx);
                    }
                    return;
                }
            }
        }
        focusItem(Math.round(-targetRotY / stepAngle));
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerUp);

    const onResize = () => {
        if (isDisposed) return;
        const w = Math.max(canvasHost.clientWidth, 1);
        const h = Math.max(canvasHost.clientHeight, 1);
        baseCamZ = w < 540 ? 6.8 : 5.75;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        camera.position.z = baseCamZ;
        renderer.setSize(w, h);
        if (reduced) renderOnce();
    };
    window.addEventListener('resize', onResize, { passive: true });

    const observer = new IntersectionObserver(
        (entries) => {
            isVisible = Boolean(entries[0]?.isIntersecting);
            if (isVisible && !isPageHidden && !reduced && !isDisposed && frameId === null) {
                animateShopRunway();
            }
        },
        { threshold: 0.05 }
    );
    observer.observe(stage);

    const disposeShopRunway = () => {
        if (isDisposed) return;
        isDisposed = true;
        if (frameId !== null) {
            cancelAnimationFrame(frameId);
            frameId = null;
        }
        observer.disconnect();
        itemHandlers.forEach(({ btn, handler }) => btn.removeEventListener('click', handler));
        prevBtn?.removeEventListener('click', onPrev);
        nextBtn?.removeEventListener('click', onNext);
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        renderer.domElement.removeEventListener('pointermove', onPointerMove);
        renderer.domElement.removeEventListener('pointerup', onPointerUp);
        renderer.domElement.removeEventListener('pointercancel', onPointerUp);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('pagehide', onPageHide);
        window.removeEventListener('pageshow', onPageShow);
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
        disposeShopRunway();
    };
    const onPageShow = (e) => {
        if (e.persisted && !isDisposed) {
            isPageHidden = false;
            onResize();
            if (isVisible && !reduced && frameId === null) animateShopRunway();
        }
    };
    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('pageshow', onPageShow);

    if (reduced) {
        renderOnce();
        return;
    }

    function animateShopRunway() {
        if (!isVisible || isPageHidden || isDisposed) {
            frameId = null;
            return;
        }
        const t = (performance.now() - t0) * 0.001;
        if (!isDragging && !userLocked) {
            targetRotY -= 0.0024;
            const nearest = ((Math.round(-targetRotY / stepAngle) % total) + total) % total;
            if (nearest !== activeIdx) {
                syncActiveUI(nearest);
                centerMannequin.setColor(paletteCycle[nearest % paletteCycle.length]);
            }
        }
        currentRotY += (targetRotY - currentRotY) * 0.1;
        carouselGroup.rotation.y = currentRotY;
        centerMannequin.update(t, 0.08);
        mannequinAnchor.rotation.y = -currentRotY * 0.4 + Math.sin(t * 0.9) * 0.2;
        renderer.render(scene, camera);
        frameId = requestAnimationFrame(animateShopRunway);
    }

    animateShopRunway();
}

export function initAtelier3D() {
    initBoutiquePortal3D();
    initProductViewer3D();
    initShopRunway3D();
    initAmbientAtelierBanner3D();
    initTilt3D();
    initRunwayCoverflow3D();
    initDressingScroll3D();
    initWardrobeDoors3D();
    initFabricCurtain3D();
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
}
