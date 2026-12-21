import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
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

function createStudioEnvironment(renderer) {
    try {
        const pmrem = new THREE.PMREMGenerator(renderer);
        const envScene = new RoomEnvironment();
        const envRT = pmrem.fromScene(envScene, 0.04);
        envScene.dispose();
        pmrem.dispose();
        return envRT;
    } catch {
        return null;
    }
}

function createFabricWeaveTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);

    for (let y = 0; y < 256; y += 4) {
        ctx.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(20,20,20,0.16)';
        ctx.fillRect(0, y, 256, 2);
    }
    for (let x = 0; x < 256; x += 4) {
        ctx.fillStyle = x % 8 === 0 ? 'rgba(255,255,255,0.14)' : 'rgba(15,15,15,0.14)';
        ctx.fillRect(x, 0, 2, 256);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(7, 7);
    return tex;
}

function createTailoredGarment3D(trackGeo, trackMat, weaveTex, initialHex = '#5E6B3A', initialFabric = 'linen') {
    const group = new THREE.Group();
    const targetColor = new THREE.Color(initialHex || '#5E6B3A');

    const garmentMat = trackMat(
        new THREE.MeshPhysicalMaterial({
            color: targetColor.clone(),
            roughness: 0.82,
            metalness: 0.02,
            sheen: 0.35,
            sheenRoughness: 0.72,
            sheenColor: new THREE.Color(0xefe7da),
            clearcoat: 0.0,
            bumpMap: weaveTex || null,
            bumpScale: 0.036,
            roughnessMap: weaveTex || null,
        })
    );
    const liningMat = trackMat(
        new THREE.MeshPhysicalMaterial({
            color: 0xefe7da,
            roughness: 0.72,
            metalness: 0.02,
            sheen: 0.4,
            bumpMap: weaveTex || null,
            bumpScale: 0.015,
        })
    );
    const walnutMat = trackMat(
        new THREE.MeshPhysicalMaterial({
            color: 0x4b3326,
            roughness: 0.32,
            metalness: 0.06,
            clearcoat: 0.48,
            clearcoatRoughness: 0.2,
        })
    );
    const brassMat = trackMat(
        new THREE.MeshStandardMaterial({
            color: 0xd9b98c,
            roughness: 0.18,
            metalness: 0.9,
        })
    );
    const buttonMat = trackMat(
        new THREE.MeshStandardMaterial({
            color: 0x1c1816,
            roughness: 0.28,
            metalness: 0.25,
        })
    );

    const hangerPivot = new THREE.Group();
    hangerPivot.position.set(0, 0.95, 0);
    group.add(hangerPivot);

    const garmentBody = new THREE.Group();
    garmentBody.position.set(0, -0.95, 0);
    hangerPivot.add(garmentBody);

    // Sculpted Walnut Hanger + Brushed Brass Swivel Hook
    const hangerCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.46, 0.56, 0.0),
        new THREE.Vector3(-0.22, 0.68, 0.02),
        new THREE.Vector3(0.0, 0.75, 0.0),
        new THREE.Vector3(0.22, 0.68, 0.02),
        new THREE.Vector3(0.46, 0.56, 0.0),
    ]);
    const hangerMesh = new THREE.Mesh(
        trackGeo(new THREE.TubeGeometry(hangerCurve, 28, 0.028, 12, false)),
        walnutMat
    );
    garmentBody.add(hangerMesh);

    const hookCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.75, 0),
        new THREE.Vector3(0, 0.94, 0),
        new THREE.Vector3(0.06, 1.07, 0),
        new THREE.Vector3(-0.04, 1.15, 0),
        new THREE.Vector3(-0.09, 1.04, 0),
    ]);
    const hookMesh = new THREE.Mesh(
        trackGeo(new THREE.TubeGeometry(hookCurve, 22, 0.017, 10, false)),
        brassMat
    );
    garmentBody.add(hookMesh);

    // Beveled Jacket Torso Silhouette (ExtrudeGeometry)
    const jacketShape = new THREE.Shape();
    jacketShape.moveTo(-0.46, -0.78);
    jacketShape.lineTo(0.46, -0.78);
    jacketShape.quadraticCurveTo(0.41, -0.42, 0.34, -0.14);
    jacketShape.quadraticCurveTo(0.41, 0.18, 0.48, 0.46);
    jacketShape.quadraticCurveTo(0.46, 0.6, 0.2, 0.67);
    jacketShape.lineTo(0.11, 0.72);
    jacketShape.lineTo(0.0, 0.54);
    jacketShape.lineTo(-0.11, 0.72);
    jacketShape.lineTo(-0.2, 0.67);
    jacketShape.quadraticCurveTo(-0.46, 0.6, -0.48, 0.46);
    jacketShape.quadraticCurveTo(-0.41, 0.18, -0.34, -0.14);
    jacketShape.quadraticCurveTo(-0.41, -0.42, -0.46, -0.78);

    const torsoGeo = trackGeo(
        new THREE.ExtrudeGeometry(jacketShape, {
            depth: 0.22,
            bevelEnabled: true,
            bevelThickness: 0.055,
            bevelSize: 0.036,
            bevelSegments: 4,
            curveSegments: 16,
        })
    );
    torsoGeo.translate(0, 0, -0.11);
    const torsoMesh = new THREE.Mesh(torsoGeo, garmentMat);
    garmentBody.add(torsoMesh);

    // Ivory Cotton Inner Shirt Visible Inside V-Opening
    const teeShape = new THREE.Shape();
    teeShape.moveTo(-0.14, 0.2);
    teeShape.lineTo(0.14, 0.2);
    teeShape.lineTo(0.16, 0.68);
    teeShape.quadraticCurveTo(0, 0.6, -0.16, 0.68);
    teeShape.closePath();

    const teeGeo = trackGeo(
        new THREE.ExtrudeGeometry(teeShape, {
            depth: 0.05,
            bevelEnabled: true,
            bevelThickness: 0.015,
            bevelSize: 0.01,
            bevelSegments: 2,
        })
    );
    teeGeo.translate(0, 0, 0.125);
    garmentBody.add(new THREE.Mesh(teeGeo, liningMat));

    // Notched Left & Right Tailored Lapels + Folded Collar
    [-1, 1].forEach((side) => {
        const lapel = new THREE.Shape();
        lapel.moveTo(0, 0.16);
        lapel.lineTo(side * 0.15, 0.69);
        lapel.lineTo(side * 0.25, 0.56);
        lapel.lineTo(side * 0.19, 0.45);
        lapel.lineTo(side * 0.22, 0.36);
        lapel.lineTo(side * 0.04, 0.14);
        lapel.closePath();

        const lapelGeo = trackGeo(
            new THREE.ExtrudeGeometry(lapel, {
                depth: 0.035,
                bevelEnabled: true,
                bevelThickness: 0.012,
                bevelSize: 0.008,
                bevelSegments: 2,
            })
        );
        lapelGeo.translate(0, 0, 0.155);
        garmentBody.add(new THREE.Mesh(lapelGeo, garmentMat));
    });

    const collarArc = trackGeo(new THREE.TorusGeometry(0.165, 0.042, 12, 24, Math.PI * 1.15));
    const collarMesh = new THREE.Mesh(collarArc, garmentMat);
    collarMesh.rotation.set(Math.PI * 0.52, 0, -Math.PI * 0.075);
    collarMesh.position.set(0, 0.69, 0.01);
    garmentBody.add(collarMesh);

    // Draped Architectural Sleeves + Tailored Cuffs
    const cuffGeo = trackGeo(new THREE.CylinderGeometry(0.115, 0.11, 0.11, 18));
    const tinyBtnGeo = trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.012, 12));
    [-1, 1].forEach((side) => {
        const sleeveCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(side * 0.44, 0.52, 0.0),
            new THREE.Vector3(side * 0.58, 0.22, 0.03),
            new THREE.Vector3(side * 0.62, -0.08, 0.07),
            new THREE.Vector3(side * 0.6, -0.34, 0.11),
        ]);
        const sleeveGeo = trackGeo(new THREE.TubeGeometry(sleeveCurve, 22, 0.112, 14, false));
        const sleeveMesh = new THREE.Mesh(sleeveGeo, garmentMat);
        sleeveMesh.scale.set(1, 1, 0.88);
        garmentBody.add(sleeveMesh);

        const cuffMesh = new THREE.Mesh(cuffGeo, garmentMat);
        cuffMesh.position.set(side * 0.6, -0.36, 0.115);
        cuffMesh.rotation.z = side * 0.06;
        cuffMesh.scale.set(1, 1, 0.88);
        garmentBody.add(cuffMesh);

        const cuffBtn = new THREE.Mesh(tinyBtnGeo, brassMat);
        cuffBtn.rotation.x = Math.PI * 0.5;
        cuffBtn.position.set(side * 0.6, -0.36, 0.215);
        garmentBody.add(cuffBtn);
    });

    // Chest Pockets, Center Seam & Horn Buttons
    const pocketGeo = trackGeo(new THREE.BoxGeometry(0.17, 0.18, 0.035));
    const flapGeo = trackGeo(new THREE.BoxGeometry(0.185, 0.045, 0.042));
    [-0.22, 0.22].forEach((px) => {
        const pocket = new THREE.Mesh(pocketGeo, garmentMat);
        pocket.position.set(px, 0.12, 0.155);
        garmentBody.add(pocket);

        const flap = new THREE.Mesh(flapGeo, garmentMat);
        flap.position.set(px, 0.21, 0.16);
        garmentBody.add(flap);
    });

    const frontBtnGeo = trackGeo(new THREE.CylinderGeometry(0.028, 0.028, 0.02, 16));
    [0.06, -0.18, -0.42].forEach((by) => {
        const btn = new THREE.Mesh(frontBtnGeo, buttonMat);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(0, by, 0.172);
        garmentBody.add(btn);
    });

    const setFabric = (type) => {
        if (type === 'silk') {
            garmentMat.roughness = 0.26;
            garmentMat.metalness = 0.14;
            garmentMat.sheen = 0.92;
            garmentMat.sheenRoughness = 0.22;
            garmentMat.clearcoat = 0.56;
            garmentMat.clearcoatRoughness = 0.16;
            garmentMat.bumpScale = 0.008;
        } else if (type === 'velvet') {
            garmentMat.roughness = 0.94;
            garmentMat.metalness = 0.0;
            garmentMat.sheen = 1.0;
            garmentMat.sheenRoughness = 0.44;
            garmentMat.clearcoat = 0.0;
            garmentMat.bumpScale = 0.024;
        } else {
            garmentMat.roughness = 0.82;
            garmentMat.metalness = 0.02;
            garmentMat.sheen = 0.35;
            garmentMat.sheenRoughness = 0.72;
            garmentMat.clearcoat = 0.0;
            garmentMat.bumpScale = 0.036;
        }
        garmentMat.needsUpdate = true;
    };

    setFabric(initialFabric);

    const setColor = (hex, immediate = false) => {
        try {
            targetColor.set(hex || '#5E6B3A');
            if (immediate) {
                garmentMat.color.copy(targetColor);
                garmentMat.sheenColor.copy(targetColor).lerp(new THREE.Color(0xefe7da), 0.55);
            }
        } catch {
            targetColor.set('#5E6B3A');
        }
    };

    const update = (t, lerpFactor = 0.1) => {
        garmentMat.color.lerp(targetColor, lerpFactor);
        garmentMat.sheenColor.copy(garmentMat.color).lerp(new THREE.Color(0xefe7da), 0.52);
        hangerPivot.rotation.z = Math.sin(t * 1.45) * 0.038;
        hangerPivot.rotation.y = Math.sin(t * 0.9) * 0.14;
        group.position.y = Math.sin(t * 1.55) * 0.03;
    };

    return { group, garmentMat, setColor, setFabric, update };
}

function createFlowingSilkWave3D(
    trackGeo,
    trackMat,
    weaveTex,
    { width = 9.5, height = 5.0, segX = 44, segY = 20, initialHex = '#B5502F' } = {}
) {
    const geo = trackGeo(new THREE.PlaneGeometry(width, height, segX, segY));
    const basePos = new Float32Array(geo.attributes.position.array);
    const targetColor = new THREE.Color(initialHex || '#B5502F');

    const mat = trackMat(
        new THREE.MeshPhysicalMaterial({
            color: targetColor.clone(),
            roughness: 0.3,
            metalness: 0.1,
            sheen: 0.95,
            sheenRoughness: 0.28,
            sheenColor: new THREE.Color(0xd9b98c),
            clearcoat: 0.38,
            clearcoatRoughness: 0.22,
            bumpMap: weaveTex || null,
            bumpScale: 0.012,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.82,
        })
    );

    const mesh = new THREE.Mesh(geo, mat);

    const setColor = (hex, immediate = false) => {
        try {
            targetColor.set(hex || '#B5502F');
            if (immediate) {
                mat.color.copy(targetColor);
            }
        } catch {
            targetColor.set('#B5502F');
        }
    };

    const update = (t, pointerX = 0, pointerY = 0) => {
        mat.color.lerp(targetColor, 0.05);
        const pos = geo.attributes.position;
        const arr = pos.array;
        const count = pos.count;

        for (let i = 0; i < count; i += 1) {
            const idx = i * 3;
            const bx = basePos[idx];
            const by = basePos[idx + 1];
            const w1 = Math.sin(bx * 0.85 + t * 1.55) * 0.24;
            const w2 = Math.cos(by * 1.15 - t * 1.2) * 0.16;
            const w3 = Math.sin((bx + by) * 0.55 + t * 0.95) * 0.12;
            const ripple = Math.exp(-((bx * 0.22 - pointerX) ** 2 + (by * 0.32 - pointerY) ** 2)) * 0.34;
            arr[idx + 2] = basePos[idx + 2] + w1 + w2 + w3 + ripple;
        }
        pos.needsUpdate = true;
        geo.computeVertexNormals();
    };

    return { mesh, mat, setColor, update };
}

function createGlassVitrineCard3D(
    trackGeo,
    trackMat,
    {
        width = 1.62,
        height = 2.16,
        brassMat,
        espressoMat,
        photoMat,
        backPlaqueMat = null,
        modelIndex = 0,
        withHook = false,
    }
) {
    const group = new THREE.Group();
    const hitMeshes = [];

    const glassMat = trackMat(
        new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            roughness: 0.05,
            metalness: 0.04,
            clearcoat: 1.0,
            clearcoatRoughness: 0.04,
            transparent: true,
            opacity: 0.13,
            depthWrite: false,
        })
    );

    const photoMesh = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(width - 0.12, height - 0.12)),
        photoMat
    );
    photoMesh.position.z = 0.026;
    photoMesh.userData.modelIndex = modelIndex;
    group.add(photoMesh);
    hitMeshes.push(photoMesh);

    const backBox = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(width - 0.06, height - 0.06, 0.07)),
        espressoMat
    );
    backBox.position.z = -0.02;
    backBox.userData.modelIndex = modelIndex;
    group.add(backBox);
    hitMeshes.push(backBox);

    if (backPlaqueMat) {
        const plaqueMesh = new THREE.Mesh(
            trackGeo(new THREE.PlaneGeometry(width - 0.18, height - 0.18)),
            backPlaqueMat
        );
        plaqueMesh.rotation.y = Math.PI;
        plaqueMesh.position.z = -0.062;
        plaqueMesh.userData.modelIndex = modelIndex;
        group.add(plaqueMesh);
        hitMeshes.push(plaqueMesh);
    }

    const barT = 0.055;
    const barD = 0.12;
    const topBar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(width, barT, barD)), brassMat);
    topBar.position.set(0, (height - barT) / 2, 0.01);
    topBar.userData.modelIndex = modelIndex;
    group.add(topBar);

    const botBar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(width, barT, barD)), brassMat);
    botBar.position.set(0, -(height - barT) / 2, 0.01);
    botBar.userData.modelIndex = modelIndex;
    group.add(botBar);

    const leftBar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(barT, height - barT * 2, barD)), brassMat);
    leftBar.position.set(-(width - barT) / 2, 0, 0.01);
    leftBar.userData.modelIndex = modelIndex;
    group.add(leftBar);

    const rightBar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(barT, height - barT * 2, barD)), brassMat);
    rightBar.position.set((width - barT) / 2, 0, 0.01);
    rightBar.userData.modelIndex = modelIndex;
    group.add(rightBar);
    hitMeshes.push(topBar, botBar, leftBar, rightBar);

    const glassMesh = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(width - 0.09, height - 0.09)),
        glassMat
    );
    glassMesh.position.z = 0.068;
    group.add(glassMesh);

    if (withHook) {
        const stem = new THREE.Mesh(
            trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 10)),
            brassMat
        );
        stem.position.set(0, height / 2 + 0.11, 0.01);
        group.add(stem);

        const hook = new THREE.Mesh(
            trackGeo(new THREE.TorusGeometry(0.075, 0.016, 10, 20, Math.PI * 1.25)),
            brassMat
        );
        hook.position.set(0, height / 2 + 0.25, 0.01);
        hook.rotation.z = -Math.PI * 0.12;
        group.add(hook);
    }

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

function createRadialGlowTexture(innerRgba, midRgba, outerRgba) {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, innerRgba);
    grad.addColorStop(0.55, midRgba);
    grad.addColorStop(1, outerRgba);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

function createStandingModelPedestal3D(
    trackGeo,
    trackMat,
    { brassMat, espressoMat, glowTex, shadowTex, photoMat, modelIndex = 0, isFinale = false }
) {
    const group = new THREE.Group();
    const floorY = -2.04;
    const plinthH = 0.14;
    const plinthTop = floorY + plinthH;
    const outerRadius = isFinale ? 1.06 : 0.88;
    const defaultAspect = 0.34;
    const modelHeight = isFinale ? 3.25 : 2.95;
    const modelWidth = modelHeight * defaultAspect;

    // 2-tier circular obsidian & brushed-brass runway plinth
    const basePlinth = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(outerRadius, outerRadius + 0.08, plinthH * 0.58, 44)),
        espressoMat
    );
    basePlinth.position.y = floorY + plinthH * 0.29;
    group.add(basePlinth);

    const topPlinth = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(outerRadius * 0.86, outerRadius * 0.9, plinthH * 0.48, 44)),
        trackMat(
            new THREE.MeshPhysicalMaterial({
                color: 0x171311,
                roughness: 0.14,
                metalness: 0.3,
                clearcoat: 0.88,
            })
        )
    );
    topPlinth.position.y = floorY + plinthH * 0.78;
    group.add(topPlinth);

    const ringMat = trackMat(
        new THREE.MeshStandardMaterial({
            color: 0xd9b98c,
            emissive: 0xd9b98c,
            emissiveIntensity: modelIndex === 0 ? 1.1 : 0.24,
            roughness: 0.22,
            metalness: 0.75,
        })
    );
    const rimRing = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(outerRadius * 0.93, 0.022, 12, 56)),
        ringMat
    );
    rimRing.rotation.x = Math.PI * 0.5;
    rimRing.position.y = plinthTop - 0.006;
    group.add(rimRing);

    const brassTrim = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(outerRadius + 0.04, 0.015, 10, 56)),
        brassMat
    );
    brassTrim.rotation.x = Math.PI * 0.5;
    brassTrim.position.y = floorY + 0.014;
    group.add(brassTrim);

    if (glowTex) {
        const poolDisc = new THREE.Mesh(
            trackGeo(new THREE.CircleGeometry(outerRadius * 1.45, 40)),
            trackMat(
                new THREE.MeshBasicMaterial({
                    map: glowTex,
                    transparent: true,
                    opacity: modelIndex === 0 ? 0.85 : 0.35,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false,
                })
            )
        );
        poolDisc.rotation.x = -Math.PI * 0.5;
        poolDisc.position.y = floorY + 0.008;
        group.add(poolDisc);
    }

    if (shadowTex) {
        const shadowDisc = new THREE.Mesh(
            trackGeo(new THREE.CircleGeometry(outerRadius * 0.68, 36)),
            trackMat(
                new THREE.MeshBasicMaterial({
                    map: shadowTex,
                    transparent: true,
                    opacity: 0.75,
                    depthWrite: false,
                })
            )
        );
        shadowDisc.rotation.x = -Math.PI * 0.5;
        shadowDisc.position.y = plinthTop + 0.006;
        group.add(shadowDisc);
    }

    // Overhead volumetric spotlight beam illuminating the model
    const spotMat = trackMat(
        new THREE.MeshBasicMaterial({
            color: 0xd9b98c,
            transparent: true,
            opacity: modelIndex === 0 ? 0.1 : 0.036,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
        })
    );
    const spotCone = new THREE.Mesh(
        trackGeo(new THREE.ConeGeometry(outerRadius * 1.15, 4.5, 28, 1, true)),
        spotMat
    );
    spotCone.position.set(0, plinthTop + 2.25, 0);
    group.add(spotCone);

    // Frameless head-to-toe alpha cutout fashion model standing directly on plinth
    const modelPlane = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(modelWidth, modelHeight)), photoMat);
    modelPlane.position.set(0, plinthTop + modelHeight * 0.5 - 0.02, 0.02);
    modelPlane.userData = { modelIndex };
    group.add(modelPlane);

    const updateModelAspect = (imgW, imgH) => {
        if (!imgW || !imgH) return;
        const aspect = imgW / imgH;
        modelPlane.scale.x = aspect / defaultAspect;
    };

    return {
        group,
        modelPlane,
        ringMat,
        spotMat,
        hitMeshes: [modelPlane, basePlinth, topPlinth],
        updateModelAspect,
    };
}

export function initFashionTunnelHero3D() {
    const stage = document.querySelector('[data-fashion-tunnel-stage]');
    if (!stage || stage.dataset.tunnelBound === '1') {
        return;
    }
    stage.dataset.tunnelBound = '1';

    const reduced = prefersReducedMotion();
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const canvasHost = stage.querySelector('[data-tunnel-canvas]');
    const fallbackEl = stage.querySelector('[data-tunnel-fallback]');
    const fallbackImg = fallbackEl?.querySelector('img') ?? null;
    const stopBtns = Array.from(stage.querySelectorAll('[data-tunnel-stop]'));
    const prevBtn = stage.querySelector('[data-tunnel-prev]');
    const nextBtn = stage.querySelector('[data-tunnel-next]');
    const counterEl = stage.querySelector('[data-tunnel-counter]');
    const progressEl = stage.querySelector('[data-tunnel-progress]');

    const tagEl = stage.querySelector('[data-tunnel-tag]');
    const titleEl = stage.querySelector('[data-tunnel-title]');
    const piecesEl = stage.querySelector('[data-tunnel-pieces]');
    const priceEl = stage.querySelector('[data-tunnel-price]');
    const linkEl = stage.querySelector('[data-tunnel-link]');

    const stickyBar = document.querySelector('[data-sticky-quick-buy]');
    const stickyDot = document.querySelector('[data-sticky-color-dot]');
    const stickyTitle = document.querySelector('[data-sticky-title]');
    const stickyColorName = document.querySelector('[data-sticky-color-name]');
    const stickyPrice = document.querySelector('[data-sticky-price]');
    const stickyBuyLink = document.querySelector('[data-sticky-buy-link]');

    const getHeaderHeight = () => {
        const hdr = document.querySelector('header');
        return Math.max(0, Math.round(hdr?.getBoundingClientRect().height || 0));
    };
    const syncHeaderCssVar = () => {
        stage.style.setProperty('--tunnel-header-h', `${getHeaderHeight()}px`);
    };
    syncHeaderCssVar();

    const models = stopBtns.map((btn) => ({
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
    let activeIdx = 0;

    const syncActiveUI = (rawIdx) => {
        const idx = Math.max(0, Math.min(total - 1, rawIdx));
        activeIdx = idx;
        const activeModel = models[idx];
        const resolvedUrl = safeUrl(activeModel.url);

        stopBtns.forEach((btn, i) => {
            const active = i === idx;
            btn.dataset.active = active ? '1' : '0';
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        if (tagEl) tagEl.textContent = activeModel.tag;
        if (titleEl) titleEl.textContent = activeModel.title;
        if (piecesEl) piecesEl.textContent = activeModel.pieces;
        if (priceEl) priceEl.textContent = activeModel.price;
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

    const bindSimpleUiFallback = () => {
        if (canvasHost) {
            canvasHost.classList.add('hidden');
            canvasHost.classList.remove('showroom-3d-viewport');
        }
        const syncFallbackBar = (rawIdx) => {
            const clamped = Math.max(0, Math.min(total - 1, rawIdx));
            syncActiveUI(clamped);
            if (progressEl) {
                progressEl.style.transform = `scaleX(${((clamped + 1) / total).toFixed(3)})`;
            }
        };
        stopBtns.forEach((btn, i) => {
            btn.addEventListener('click', () => syncFallbackBar(i));
        });
        prevBtn?.addEventListener('click', () => syncFallbackBar(activeIdx - 1));
        nextBtn?.addEventListener('click', () => syncFallbackBar(activeIdx + 1));
    };

    if (!canvasHost || canvasHost.dataset.canvasBound === '1') {
        bindSimpleUiFallback();
        return;
    }

    let renderer;
    let frameId = null;

    try {
        renderer = new THREE.WebGLRenderer({
            alpha: false,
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
    scene.background = new THREE.Color(0x1b1715);
    scene.fog = new THREE.FogExp2(0x1b1715, 0.032);

    const envRT = createStudioEnvironment(renderer);
    if (envRT) {
        scene.environment = envRT.texture;
        scene.environmentIntensity = 0.88;
    }

    const w0 = Math.max(canvasHost.clientWidth, 1);
    const h0 = Math.max(canvasHost.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(48, w0 / h0, 0.1, 80);
    let portraitZOffset = 0;
    let portraitLookXDamp = 1;
    const applyCameraMetrics = (w, h) => {
        const aspect = w / Math.max(h, 1);
        const isPortrait = aspect < 0.88;
        camera.fov = isPortrait ? Math.min(60, 48 + (0.88 - aspect) * 28) : 48;
        portraitZOffset = isPortrait ? 1.15 : 0;
        portraitLookXDamp = isPortrait ? 0.55 : 1;
        camera.aspect = aspect;
        camera.updateProjectionMatrix();
    };
    applyCameraMetrics(w0, h0);
    camera.position.set(0.22, -0.05, 3.6 + portraitZOffset);
    camera.lookAt(0, -0.15, -8);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w0, h0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.className = 'w-full h-full block';
    renderer.domElement.setAttribute('aria-label', 'نفق عرض أزياء سَديم ثلاثي الأبعاد');
    canvasHost.innerHTML = '';
    canvasHost.appendChild(renderer.domElement);

    // Warm Museum Corridor Lighting + Travelling Key Light + Finale Golden Portal
    scene.add(new THREE.AmbientLight(0xf6f0e6, 0.92));

    const overheadDir = new THREE.DirectionalLight(0xfff4e4, 1.5);
    overheadDir.position.set(2, 7, 8);
    scene.add(overheadDir);

    const travelLight = new THREE.PointLight(0xfff1dc, 3.5, 19);
    travelLight.position.set(0, 1.4, 2.0);
    scene.add(travelLight);

    const endBeacon = new THREE.PointLight(0xd9b98c, 4.6, 28);
    endBeacon.position.set(0, 0.4, -28.5);
    scene.add(endBeacon);

    const midTerracotta = new THREE.PointLight(0xb5502f, 2.4, 26);
    midTerracotta.position.set(0, -1.0, -13.5);
    scene.add(midTerracotta);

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

    const glowTex = createRadialGlowTexture(
        'rgba(217, 185, 140, 0.58)',
        'rgba(181, 80, 47, 0.24)',
        'rgba(27, 23, 21, 0)'
    );
    const shadowTex = createRadialGlowTexture(
        'rgba(10, 8, 7, 0.85)',
        'rgba(18, 14, 12, 0.4)',
        'rgba(27, 23, 21, 0)'
    );
    if (glowTex) loadedTextures.push(glowTex);
    if (shadowTex) loadedTextures.push(shadowTex);

    const brassMat = trackMat(
        new THREE.MeshStandardMaterial({
            color: 0xd9b98c,
            roughness: 0.18,
            metalness: 0.9,
        })
    );
    const espressoMat = trackMat(
        new THREE.MeshStandardMaterial({
            color: 0x241e1c,
            roughness: 0.38,
            metalness: 0.25,
        })
    );
    const archGlowMat = trackMat(
        new THREE.MeshStandardMaterial({
            color: 0xd9b98c,
            emissive: 0xd9b98c,
            emissiveIntensity: 0.92,
            roughness: 0.2,
            metalness: 0.65,
        })
    );

    // Glossy Obsidian Gallery Runway Floor + Terracotta Center Runner + Brass Edge Rails
    const floor = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(16, 50)),
        trackMat(
            new THREE.MeshPhysicalMaterial({
                color: 0x151110,
                roughness: 0.11,
                metalness: 0.3,
                clearcoat: 0.92,
                clearcoatRoughness: 0.08,
            })
        )
    );
    floor.rotation.x = -Math.PI * 0.5;
    floor.position.set(0, -2.05, -15);
    scene.add(floor);

    const railGeo = trackGeo(new THREE.BoxGeometry(0.055, 0.02, 42));
    [-1.68, 1.68].forEach((x) => {
        const rail = new THREE.Mesh(railGeo, archGlowMat);
        rail.position.set(x, -2.03, -15);
        scene.add(rail);
    });

    const centerStrip = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.12, 0.014, 42)),
        trackMat(
            new THREE.MeshStandardMaterial({
                color: 0xb5502f,
                emissive: 0xb5502f,
                emissiveIntensity: 0.58,
                roughness: 0.32,
            })
        )
    );
    centerStrip.position.set(0, -2.035, -15);
    scene.add(centerStrip);

    // 9 Deep Double-Tiered Architectural Vault Arches with Overhead Track Truss
    const outerArchGeo = trackGeo(new THREE.TorusGeometry(3.85, 0.16, 14, 56, Math.PI));
    const innerBrassArchGeo = trackGeo(new THREE.TorusGeometry(3.52, 0.045, 12, 56, Math.PI));
    const coveGlowGeo = trackGeo(new THREE.TorusGeometry(3.66, 0.022, 10, 56, Math.PI));
    const pillarGeo = trackGeo(new THREE.BoxGeometry(0.28, 2.7, 0.28));
    const pillarCapGeo = trackGeo(new THREE.BoxGeometry(0.38, 0.12, 0.38));
    const thresholdGeo = trackGeo(new THREE.BoxGeometry(7.7, 0.018, 0.05));
    const ceilingBarGeo = trackGeo(new THREE.BoxGeometry(2.8, 0.06, 0.06));
    const spotPodGeo = trackGeo(new THREE.CylinderGeometry(0.07, 0.1, 0.18, 16));

    for (let k = 0; k < 9; k += 1) {
        const az = 2.6 - k * 4.5;
        const archGroup = new THREE.Group();
        archGroup.position.set(0, 0, az);

        const outerArch = new THREE.Mesh(outerArchGeo, espressoMat);
        outerArch.position.y = 0.6;
        archGroup.add(outerArch);

        const innerBrass = new THREE.Mesh(innerBrassArchGeo, brassMat);
        innerBrass.position.y = 0.6;
        archGroup.add(innerBrass);

        const coveGlow = new THREE.Mesh(coveGlowGeo, archGlowMat);
        coveGlow.position.set(0, 0.6, -0.06);
        archGroup.add(coveGlow);

        [-3.85, 3.85].forEach((px) => {
            const pillar = new THREE.Mesh(pillarGeo, espressoMat);
            pillar.position.set(px, -0.72, 0);
            archGroup.add(pillar);

            const baseCap = new THREE.Mesh(pillarCapGeo, brassMat);
            baseCap.position.set(px, -1.98, 0);
            archGroup.add(baseCap);

            const topCap = new THREE.Mesh(pillarCapGeo, brassMat);
            topCap.position.set(px, 0.56, 0);
            archGroup.add(topCap);
        });

        const ceilingBar = new THREE.Mesh(ceilingBarGeo, espressoMat);
        ceilingBar.position.set(0, 4.18, 0);
        archGroup.add(ceilingBar);

        [-0.95, 0.95].forEach((sx) => {
            const pod = new THREE.Mesh(spotPodGeo, brassMat);
            pod.position.set(sx, 4.06, 0);
            archGroup.add(pod);
        });

        const threshold = new THREE.Mesh(thresholdGeo, brassMat);
        threshold.position.set(0, -2.035, 0);
        archGroup.add(threshold);

        scene.add(archGroup);
    }

    // Tunnel Finale Golden Horizon Portal (z = -28.5)
    const beaconGroup = new THREE.Group();
    beaconGroup.position.set(0, 0.25, -28.5);
    scene.add(beaconGroup);

    const beaconOuterRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.15, 0.036, 14, 72)), brassMat);
    beaconGroup.add(beaconOuterRing);

    const beaconRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.55, 0.028, 12, 64)), archGlowMat);
    beaconGroup.add(beaconRing);

    const beaconInnerRing = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(1.02, 0.02, 12, 56)),
        trackMat(
            new THREE.MeshStandardMaterial({
                color: 0xb5502f,
                emissive: 0xb5502f,
                emissiveIntensity: 0.72,
                roughness: 0.25,
            })
        )
    );
    beaconGroup.add(beaconInnerRing);

    const beaconCore = new THREE.Mesh(
        trackGeo(new THREE.OctahedronGeometry(0.38, 0)),
        trackMat(
            new THREE.MeshPhysicalMaterial({
                color: 0xd9b98c,
                metalness: 0.92,
                roughness: 0.14,
                emissive: 0xb5502f,
                emissiveIntensity: 0.35,
            })
        )
    );
    beaconGroup.add(beaconCore);

    if (glowTex) {
        const portalAura = new THREE.Mesh(
            trackGeo(new THREE.CircleGeometry(3.2, 48)),
            trackMat(
                new THREE.MeshBasicMaterial({
                    map: glowTex,
                    transparent: true,
                    opacity: 0.45,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false,
                })
            )
        );
        portalAura.position.z = -0.2;
        beaconGroup.add(portalAura);
    }

    // Floating Atmospheric Golden Dust Corridor
    const dustCount = 180;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i += 1) {
        dustPositions[i * 3] = (((i * 73) % 100) / 100 - 0.5) * 6.8;
        dustPositions[i * 3 + 1] = (((i * 41) % 100) / 100 - 0.35) * 4.4;
        dustPositions[i * 3 + 2] = 4.0 - (i / dustCount) * 34.0;
    }
    const dustGeo = trackGeo(new THREE.BufferGeometry());
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustPoints = new THREE.Points(
        dustGeo,
        trackMat(new THREE.PointsMaterial({ color: 0xd9b98c, size: 0.048, transparent: true, opacity: 0.65 }))
    );
    scene.add(dustPoints);

    // 5 Frameless Standing Full-Body Fashion Models Along Runway Corridor
    const stopCamZ = [3.6, -1.6, -6.8, -12.0, -17.6];
    const stopCamX = [0.22, -0.22, 0.22, -0.22, 0];
    const stopLookX = [0.82, -0.82, 0.82, -0.82, 0];
    const stopLookZ = [-2.2, -7.4, -12.6, -17.8, -22.8];

    const texLoader = new THREE.TextureLoader();
    const clickableMeshes = [];
    const modelExhibits = [];

    let isDisposed = false;
    let isPageHidden = false;
    let isVisible = true;
    const renderOnce = () => {
        if (!isDisposed) renderer.render(scene, camera);
    };

    models.forEach((model, i) => {
        const isLast = i === total - 1;
        const side = i % 2 === 0 ? 1 : -1;
        const ax = isLast ? 0 : side * 1.48;
        const az = -1.8 - i * 5.2;
        const rotY = isLast ? 0 : -side * 0.24;

        const photoMat = trackMat(
            new THREE.MeshStandardMaterial({
                color: 0xffffff,
                transparent: true,
                alphaTest: 0.08,
                roughness: 0.56,
                metalness: 0.04,
                side: THREE.DoubleSide,
            })
        );

        const exhibit = createStandingModelPedestal3D(trackGeo, trackMat, {
            brassMat,
            espressoMat,
            glowTex,
            shadowTex,
            photoMat,
            modelIndex: i,
            isFinale: isLast,
        });
        exhibit.group.position.set(ax, 0, az);
        exhibit.group.rotation.y = rotY;
        scene.add(exhibit.group);

        modelExhibits.push({
            group: exhibit.group,
            modelPlane: exhibit.modelPlane,
            ringMat: exhibit.ringMat,
            spotMat: exhibit.spotMat,
            baseRotY: rotY,
        });
        clickableMeshes.push(...exhibit.hitMeshes);

        if (model.image) {
            texLoader.load(model.image, (tex) => {
                if (isDisposed) {
                    tex.dispose();
                    return;
                }
                tex.colorSpace = THREE.SRGBColorSpace;
                loadedTextures.push(tex);
                photoMat.map = tex;
                photoMat.needsUpdate = true;
                if (tex.image?.width && tex.image?.height) {
                    exhibit.updateModelAspect(tex.image.width, tex.image.height);
                }
                if (reduced) renderOnce();
            });
        }
    });

    const highlightStop = (idx) => {
        modelExhibits.forEach((ex, i) => {
            const active = i === idx;
            ex.ringMat.emissiveIntensity = active ? 1.15 : 0.22;
            ex.spotMat.opacity = active ? 0.1 : 0.036;
        });
    };

    let targetProgress = 0;
    let currentProgress = 0;
    let hoverPtrX = 0;
    let hoverPtrY = 0;
    let pointerDownX = 0;
    let pointerDownY = 0;
    let dragDistance = 0;
    let isPointerActive = false;
    let pinnedTrigger = null;
    const t0 = performance.now();

    const raycaster = new THREE.Raycaster();
    const ndcPointer = new THREE.Vector2();

    const sampleTrack = (arr, prog) => {
        const scaled = Math.max(0, Math.min(arr.length - 1, prog * (arr.length - 1)));
        const idx0 = Math.floor(scaled);
        const idx1 = Math.min(arr.length - 1, idx0 + 1);
        const frac = scaled - idx0;
        return arr[idx0] + (arr[idx1] - arr[idx0]) * frac;
    };

    const applyTunnelPose = (prog) => {
        const camZ = sampleTrack(stopCamZ, prog) + portraitZOffset;
        const camX = sampleTrack(stopCamX, prog) * portraitLookXDamp + hoverPtrX * 0.42;
        const camY = -0.06 + hoverPtrY * 0.22;
        camera.position.set(camX, camY, camZ);

        // Lock look-target progression to camera progress so camera never overtakes lookZ during flight
        const lookX = sampleTrack(stopLookX, prog) * portraitLookXDamp + hoverPtrX * 0.24;
        const lookY = -0.18 + hoverPtrY * 0.14;
        const lookZ = Math.min(sampleTrack(stopLookZ, prog), camZ - 3.5);
        camera.lookAt(lookX, lookY, lookZ);

        travelLight.position.set(camX * 0.5, 1.4, camZ - 2.6);

        if (progressEl) {
            const visualRatio = Math.max(0.2, Math.min(1, (prog * (total - 1) + 1) / total));
            progressEl.style.transform = `scaleX(${visualRatio.toFixed(3)})`;
        }
    };

    const flyToStop = (rawIdx) => {
        const idx = Math.max(0, Math.min(total - 1, rawIdx));
        const normProg = total > 1 ? idx / (total - 1) : 0;

        syncActiveUI(idx);
        highlightStop(idx);

        if (pinnedTrigger && !reduced) {
            const targetScroll =
                pinnedTrigger.start + normProg * 0.89 * (pinnedTrigger.end - pinnedTrigger.start);
            window.scrollTo({ top: Math.round(targetScroll), behavior: 'smooth' });
            return;
        }

        targetProgress = normProg;
        if (reduced) {
            currentProgress = normProg;
            applyTunnelPose(currentProgress);
            renderOnce();
        }
    };

    const stopHandlers = stopBtns.map((btn, i) => {
        const handler = () => flyToStop(i);
        btn.addEventListener('click', handler);
        return { btn, handler };
    });

    const onPrev = () => flyToStop(activeIdx - 1);
    const onNext = () => flyToStop(activeIdx + 1);
    prevBtn?.addEventListener('click', onPrev);
    nextBtn?.addEventListener('click', onNext);

    const onHoverMove = (e) => {
        if (isCoarse) return;
        const rect = canvasHost.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        hoverPtrX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        hoverPtrY = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    canvasHost.addEventListener('pointermove', onHoverMove, { passive: true });

    const onPointerDown = (e) => {
        isPointerActive = true;
        pointerDownX = e.clientX;
        pointerDownY = e.clientY;
        dragDistance = 0;
    };
    const onPointerMoveDrag = (e) => {
        if (!isPointerActive) return;
        const dx = e.clientX - pointerDownX;
        const dy = e.clientY - pointerDownY;
        dragDistance = Math.max(dragDistance, Math.hypot(dx, dy));
    };
    const onPointerUp = (e) => {
        if (!isPointerActive) return;
        isPointerActive = false;
        const dx = e.clientX - pointerDownX;
        const dy = e.clientY - pointerDownY;

        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            flyToStop(dx < 0 ? activeIdx + 1 : activeIdx - 1);
            return;
        }

        if (dragDistance < 8) {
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
                        if (targetUrl !== '#') window.location.href = targetUrl;
                    } else {
                        flyToStop(hitIdx);
                    }
                }
            }
        }
    };

    const onPointerCancel = () => {
        isPointerActive = false;
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMoveDrag);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerCancel);

    // Pinned Scroll Lock beneath site header: locks page scroll until visitor completes the full tunnel journey (01 -> 05)
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
        const st = ScrollTrigger.create({
            trigger: stage,
            start: () => `top ${getHeaderHeight()}px`,
            end: () => `+=${window.innerWidth < 768 ? 2400 : 3400}`,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.55,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
                const depthProg = Math.min(1, self.progress / 0.9);
                targetProgress = depthProg;
                const nearest = Math.min(total - 1, Math.round(depthProg * (total - 1)));
                if (nearest !== activeIdx) {
                    syncActiveUI(nearest);
                    highlightStop(nearest);
                }
            },
        });
        pinnedTrigger = st;

        return () => {
            pinnedTrigger = null;
            st.kill();
        };
    });

    const onResize = () => {
        if (isDisposed) return;
        syncHeaderCssVar();
        const w = Math.max(canvasHost.clientWidth, 1);
        const h = Math.max(canvasHost.clientHeight, 1);
        applyCameraMetrics(w, h);
        renderer.setSize(w, h);
        applyTunnelPose(currentProgress);
        if (reduced) {
            renderOnce();
        }
    };
    window.addEventListener('resize', onResize, { passive: true });

    const observer = new IntersectionObserver(
        (entries) => {
            isVisible = Boolean(entries[0]?.isIntersecting);
            if (stickyBar) {
                stickyBar.classList.toggle('opacity-0', isVisible);
                stickyBar.classList.toggle('pointer-events-none', isVisible);
                stickyBar.classList.toggle('translate-y-3', isVisible);
            }
            if (isVisible && !isPageHidden && !reduced && !isDisposed && frameId === null) {
                animateTunnel();
            }
        },
        { threshold: 0.05 }
    );
    observer.observe(stage);

    const disposeTunnel = () => {
        if (isDisposed) return;
        isDisposed = true;
        if (frameId !== null) {
            cancelAnimationFrame(frameId);
            frameId = null;
        }
        observer.disconnect();
        mm.revert();
        stopHandlers.forEach(({ btn, handler }) => btn.removeEventListener('click', handler));
        prevBtn?.removeEventListener('click', onPrev);
        nextBtn?.removeEventListener('click', onNext);
        canvasHost.removeEventListener('pointermove', onHoverMove);
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        renderer.domElement.removeEventListener('pointermove', onPointerMoveDrag);
        renderer.domElement.removeEventListener('pointerup', onPointerUp);
        renderer.domElement.removeEventListener('pointercancel', onPointerCancel);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('pagehide', onPageHide);
        window.removeEventListener('pageshow', onPageShow);
        sharedGeos.forEach((g) => g.dispose());
        sharedMats.forEach((m) => m.dispose());
        loadedTextures.forEach((tex) => tex.dispose());
        envRT?.dispose();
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
        disposeTunnel();
    };

    const onPageShow = (e) => {
        if (e.persisted && !isDisposed) {
            isPageHidden = false;
            onResize();
            if (isVisible && !reduced && frameId === null) {
                animateTunnel();
            }
        }
    };

    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('pageshow', onPageShow);

    if (reduced) {
        applyTunnelPose(0);
        renderOnce();
        return;
    }

    let lastFrameTime = performance.now();
    function animateTunnel() {
        if (!isVisible || isPageHidden || isDisposed) {
            frameId = null;
            return;
        }
        const now = performance.now();
        const dt = Math.min(Math.max((now - lastFrameTime) * 0.001, 0.008), 0.06);
        lastFrameTime = now;
        const t = (now - t0) * 0.001;
        const smoothAlpha = 1 - Math.exp(-8.5 * dt);
        currentProgress += (targetProgress - currentProgress) * smoothAlpha;

        applyTunnelPose(currentProgress);

        modelExhibits.forEach((ex, i) => {
            ex.modelPlane.scale.y = 1 + Math.sin(t * 1.7 + i * 1.1) * 0.008;
            ex.group.rotation.y = ex.baseRotY + Math.sin(t * 1.1 + i * 0.9) * 0.03;
        });

        beaconOuterRing.rotation.z = -t * 0.22;
        beaconRing.rotation.z = t * 0.35;
        beaconInnerRing.rotation.z = -t * 0.48;
        beaconCore.rotation.y = t * 0.85;
        beaconCore.rotation.x = Math.sin(t * 0.9) * 0.25;
        dustPoints.rotation.z = Math.sin(t * 0.22) * 0.04;

        renderer.render(scene, camera);
        frameId = requestAnimationFrame(animateTunnel);
    }

    animateTunnel();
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
            end: () => (window.innerWidth < 768 ? 'top 32%' : 'center 38%'),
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

    const setCurtainOpen = (nextOpen) => {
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
    };

    toggleBtn?.addEventListener('click', () => {
        setCurtainOpen(!stage.classList.contains('is-curtain-open'));
    });

    curtainOverlay.addEventListener('click', () => {
        if (!stage.classList.contains('is-curtain-open')) {
            setCurtainOpen(true);
        }
    });
}

export function initDressingScroll3D() {
    const stage = document.querySelector('[data-dressing-stage]');
    if (!stage || stage.dataset.dressingBound === '1') {
        return;
    }
    stage.dataset.dressingBound = '1';

    const mirrorEl = stage.querySelector('[data-dressing-mirror]');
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
    let mobileManualLock = false;
    let lastScrollY = window.scrollY;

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
                mobileManualLock = true;
                lastScrollY = window.scrollY;
                activateStep(idx);
            }
        });
    });

    if (mirrorEl) {
        let swipeDownX = 0;
        let swipeDownY = 0;
        let swiping = false;
        mirrorEl.addEventListener(
            'pointerdown',
            (e) => {
                swiping = true;
                swipeDownX = e.clientX;
                swipeDownY = e.clientY;
            },
            { passive: true }
        );
        mirrorEl.addEventListener(
            'pointerup',
            (e) => {
                if (!swiping) return;
                swiping = false;
                const dx = e.clientX - swipeDownX;
                const dy = e.clientY - swipeDownY;
                if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.25) {
                    mobileManualLock = true;
                    lastScrollY = window.scrollY;
                    activateStep(activeIndex + (dx < 0 ? 1 : -1));
                }
            },
            { passive: true }
        );
        mirrorEl.addEventListener(
            'pointercancel',
            () => {
                swiping = false;
            },
            { passive: true }
        );
    }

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

    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        const st = ScrollTrigger.create({
            trigger: stage,
            start: 'top 65%',
            end: 'bottom 45%',
            scrub: 0.35,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
                if (mobileManualLock) {
                    if (Math.abs(window.scrollY - lastScrollY) > 120) {
                        mobileManualLock = false;
                    } else {
                        return;
                    }
                }
                const nextStep = Math.min(
                    layers.length - 1,
                    Math.floor(self.progress * (layers.length - 0.02))
                );
                if (nextStep !== activeIndex) {
                    activateStep(nextStep);
                }
            },
        });

        return () => {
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
            end: () => (window.innerWidth < 768 ? 'top 30%' : 'center 36%'),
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

    const setWardrobeOpen = (nextOpen) => {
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
    };

    toggleBtn?.addEventListener('click', () => {
        setWardrobeOpen(!stage.classList.contains('is-wardrobe-open'));
    });

    doorsOverlay.addEventListener('click', () => {
        if (!stage.classList.contains('is-wardrobe-open')) {
            setWardrobeOpen(true);
        }
    });
}

export function initTilt3D() {
    if (prefersReducedMotion()) {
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

        const applyTilt = (relX, relY, scaleRatio = 1) => {
            if (resetTimer) {
                clearTimeout(resetTimer);
                resetTimer = null;
            }
            card.classList.remove('is-tilt-resetting');
            const clampedX = Math.max(0, Math.min(1, relX));
            const clampedY = Math.max(0, Math.min(1, relY));
            const rotY = (clampedX - 0.5) * (maxDeg * 2 * scaleRatio);
            const rotX = (0.5 - clampedY) * (maxDeg * 2 * scaleRatio);

            card.style.transform = `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
            card.style.setProperty('--glare-x', `${(clampedX * 100).toFixed(1)}%`);
            card.style.setProperty('--glare-y', `${(clampedY * 100).toFixed(1)}%`);
            card.style.setProperty('--glare-opacity', '1');

            depthLayers.forEach((layer) => {
                const z = Number(layer.dataset.depthZ || 24);
                const shiftX = (clampedX - 0.5) * (z * 0.25 * scaleRatio);
                const shiftY = (clampedY - 0.5) * (z * 0.25 * scaleRatio);
                layer.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, ${z}px)`;
            });
        };

        const resetTilt = () => {
            if (rafId !== null) {
                cancelAnimationFrame(rafId);
                rafId = null;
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
        };

        card.addEventListener('pointerenter', (e) => {
            if (e.pointerType === 'touch') return;
            if (resetTimer) {
                clearTimeout(resetTimer);
                resetTimer = null;
            }
            card.classList.remove('is-tilt-resetting');
        });

        card.addEventListener('pointermove', (e) => {
            if (e.pointerType === 'touch') return;
            if (rafId !== null) {
                cancelAnimationFrame(rafId);
            }
            rafId = requestAnimationFrame(() => {
                const rect = card.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                applyTilt((e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height, 1);
            });
        });

        card.addEventListener('pointerleave', (e) => {
            if (e.pointerType === 'touch') return;
            resetTilt();
        });

        card.addEventListener(
            'pointerdown',
            (e) => {
                if (e.pointerType !== 'touch') return;
                const rect = card.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                applyTilt((e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height, 0.6);
            },
            { passive: true }
        );
        card.addEventListener(
            'pointerup',
            (e) => {
                if (e.pointerType === 'touch') resetTilt();
            },
            { passive: true }
        );
        card.addEventListener(
            'pointercancel',
            (e) => {
                if (e.pointerType === 'touch') resetTilt();
            },
            { passive: true }
        );
    });
}

export function initProductViewer3D() {
    const viewer = document.querySelector('[data-product-3d-viewer]');
    if (!viewer || viewer.dataset.viewerBound === '1') {
        return;
    }
    viewer.dataset.viewerBound = '1';

    const modeButtons = Array.from(viewer.querySelectorAll('[data-product-3d-mode]'));
    const fabricButtons = Array.from(viewer.querySelectorAll('[data-product-3d-fabric]'));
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
    let currentFabricType = 'linen';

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
    let envRT = null;
    let weaveTex = null;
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
    let defaultCamZ = 4.85;
    let userZoomDelta = 0;
    let currentCamZ = 4.85;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let prevPinchDist = null;
    const activePointers = new Map();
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
                ambientLight.intensity = 0.5;
                keyLight.intensity = 1.25;
                brassRim.intensity = 3.8;
                warmFill.intensity = 3.1;
                if (scene) scene.environmentIntensity = 0.5;
            } else {
                ambientLight.color.setHex(0xf6f0e6);
                ambientLight.intensity = 0.9;
                keyLight.intensity = 1.9;
                brassRim.intensity = 2.5;
                warmFill.intensity = 1.65;
                if (scene) scene.environmentIntensity = 0.84;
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

    const syncViewportCamera = (w, h) => {
        const aspect = w / Math.max(h, 1);
        const isPortrait = aspect < 0.8;
        defaultCamZ = isPortrait ? 5.55 : 4.85;
        targetCamZ = Math.max(3.15, Math.min(6.5, defaultCamZ + userZoomDelta));
        if (!camera) return;
        camera.fov = isPortrait ? 44 : 38;
        camera.aspect = aspect;
        camera.updateProjectionMatrix();
    };

    const onResize = () => {
        if (!renderer || !camera || isDisposed || activeMode === '2d') return;
        const w = Math.max(canvasHost.clientWidth, 1);
        const h = Math.max(canvasHost.clientHeight, 1);
        syncViewportCamera(w, h);
        renderer.setSize(w, h);
        if (reduced) {
            currentCamZ = targetCamZ;
            camera.position.z = currentCamZ;
            renderOnce();
        }
    };

    const getPinchDistance = () => {
        const pts = Array.from(activePointers.values());
        if (pts.length < 2) return null;
        return Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    };

    const applyReducedProductPose = () => {
        currentRotY = targetRotY;
        currentRotX = targetRotX;
        currentCamZ = targetCamZ;
        if (camera) camera.position.z = currentCamZ;
        if (slabGroup) {
            slabGroup.rotation.y = currentRotY;
            slabGroup.rotation.x = currentRotX;
        }
        if (mannequinGroup) {
            mannequinGroup.rotation.y = currentRotY;
            mannequinGroup.rotation.x = currentRotX * 0.6;
        }
        renderOnce();
    };

    const onPointerDown = (e) => {
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (activePointers.size >= 2) {
            isDragging = false;
            prevPinchDist = getPinchDistance();
        } else {
            isDragging = true;
            dragStartX = e.clientX;
            dragStartY = e.clientY;
            prevPinchDist = null;
        }
        try {
            renderer?.domElement.setPointerCapture?.(e.pointerId);
        } catch {
            // Ignore synthetic pointer capture failures
        }
    };

    const onPointerMove = (e) => {
        if (!activePointers.has(e.pointerId)) return;
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (activePointers.size >= 2) {
            const dist = getPinchDistance();
            if (dist !== null && prevPinchDist !== null) {
                userZoomDelta = Math.max(-2.1, Math.min(1.65, userZoomDelta - (dist - prevPinchDist) * 0.012));
                targetCamZ = Math.max(3.15, Math.min(6.5, defaultCamZ + userZoomDelta));
                if (reduced) applyReducedProductPose();
            }
            prevPinchDist = dist;
            return;
        }

        if (!isDragging) return;
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        targetRotY += dx * 0.011;
        targetRotX = Math.max(-0.38, Math.min(0.38, targetRotX + dy * 0.005));
        if (reduced) {
            applyReducedProductPose();
        }
    };

    const onPointerUp = (e) => {
        activePointers.delete(e.pointerId);
        prevPinchDist = null;
        try {
            renderer?.domElement.releasePointerCapture?.(e.pointerId);
        } catch {
            // Ignore synthetic pointer release failures
        }
        if (activePointers.size === 1) {
            const [remaining] = activePointers.values();
            isDragging = true;
            dragStartX = remaining.x;
            dragStartY = remaining.y;
        } else {
            isDragging = false;
        }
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
        envRT = createStudioEnvironment(renderer);
        if (envRT) {
            scene.environment = envRT.texture;
            scene.environmentIntensity = 0.84;
        }
        weaveTex = createFabricWeaveTexture();
        camera = new THREE.PerspectiveCamera(38, w0 / h0, 0.1, 40);
        syncViewportCamera(w0, h0);
        currentCamZ = targetCamZ;
        camera.position.set(0, 0.1, currentCamZ);

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(w0, h0);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.06;
        renderer.domElement.className = 'w-full h-full block';
        canvasHost.innerHTML = '';
        canvasHost.appendChild(renderer.domElement);

        ambientLight = new THREE.AmbientLight(0xf6f0e6, 0.9);
        scene.add(ambientLight);
        keyLight = new THREE.DirectionalLight(0xfff4e4, 1.9);
        keyLight.position.set(3, 4.5, 5);
        scene.add(keyLight);

        brassRim = new THREE.PointLight(0xd9b98c, 2.5, 14);
        brassRim.position.set(3.5, 2, -2.5);
        scene.add(brassRim);

        warmFill = new THREE.PointLight(0xb5502f, 1.65, 14);
        warmFill.position.set(-3.5, -1.5, 2.5);
        scene.add(warmFill);

        const brassMat = trackMat(
            new THREE.MeshStandardMaterial({
                color: 0xd9b98c,
                roughness: 0.2,
                metalness: 0.88,
            })
        );
        const espressoMat = trackMat(
            new THREE.MeshStandardMaterial({
                color: 0x221d1b,
                roughness: 0.4,
                metalness: 0.22,
            })
        );

        // Reflective Obsidian Pedestal + Concentric Glow Rings + Overhead Volumetric Beam
        const baseMesh = new THREE.Mesh(
            trackGeo(new THREE.CylinderGeometry(1.65, 1.82, 0.16, 48)),
            trackMat(new THREE.MeshPhysicalMaterial({ color: 0x1b1715, roughness: 0.16, metalness: 0.25, clearcoat: 0.65 }))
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

        const innerRing = new THREE.Mesh(
            trackGeo(new THREE.TorusGeometry(1.15, 0.018, 10, 60)),
            trackMat(new THREE.MeshStandardMaterial({ color: 0xb5502f, emissive: 0xb5502f, emissiveIntensity: 0.45 }))
        );
        innerRing.rotation.x = Math.PI * 0.5;
        innerRing.position.set(0, -1.52, 0);
        scene.add(innerRing);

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

        // Mode 1: Museum Reflective Glass & Brushed Brass Vitrine + Atelier Back Certificate
        slabGroup = new THREE.Group();
        slabGroup.position.set(0, 0.08, 0);
        slabGroup.rotation.y = currentRotY;
        scene.add(slabGroup);

        photoMat = trackMat(
            new THREE.MeshStandardMaterial({
                color: 0xf6f0e6,
                roughness: 0.3,
                metalness: 0.05,
            })
        );

        backPlaqueTex = createAtelierBackPlaqueTexture(
            viewer.dataset.productTitle || '',
            viewer.dataset.productBrand || '',
            viewer.dataset.productPrice || ''
        );
        const backPlaqueMat = backPlaqueTex
            ? trackMat(
                  new THREE.MeshStandardMaterial({
                      map: backPlaqueTex,
                      roughness: 0.32,
                      metalness: 0.16,
                  })
              )
            : null;

        const vitrine = createGlassVitrineCard3D(trackGeo, trackMat, {
            width: 1.98,
            height: 2.58,
            brassMat,
            espressoMat,
            photoMat,
            backPlaqueMat,
            modelIndex: 0,
        });
        slabGroup.add(vitrine.group);

        // Mode 2: Bespoke 3D Tailored Overshirt/Jacket (Color & Fabric Texture Reactive)
        mannequinGroup = new THREE.Group();
        mannequinGroup.position.set(0, -0.02, 0);
        mannequinGroup.visible = false;
        scene.add(mannequinGroup);

        mannequinHelper = createTailoredGarment3D(trackGeo, trackMat, weaveTex, currentColorHex, currentFabricType);
        mannequinHelper.group.scale.set(1.2, 1.2, 1.2);
        mannequinGroup.add(mannequinHelper.group);

        const haloRing = new THREE.Mesh(
            trackGeo(new THREE.TorusGeometry(1.12, 0.016, 10, 64)),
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
        userZoomDelta = Math.max(-2.1, userZoomDelta - 0.55);
        targetCamZ = Math.max(3.15, Math.min(6.5, defaultCamZ + userZoomDelta));
        if (reduced && camera) {
            currentCamZ = targetCamZ;
            camera.position.z = currentCamZ;
            renderOnce();
        }
    };
    const onZoomOut = () => {
        userZoomDelta = Math.min(1.65, userZoomDelta + 0.55);
        targetCamZ = Math.max(3.15, Math.min(6.5, defaultCamZ + userZoomDelta));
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

    const fabricHandlers = fabricButtons.map((btn) => {
        const handler = () => {
            const fab = btn.getAttribute('data-product-3d-fabric') || 'linen';
            currentFabricType = fab;
            fabricButtons.forEach((b) => {
                const active = b === btn;
                b.dataset.active = active ? '1' : '0';
                b.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
            mannequinHelper?.setFabric(fab);
            if (activeMode !== 'mannequin') {
                setMode('mannequin');
            } else if (reduced) {
                renderOnce();
            }
        };
        btn.addEventListener('click', handler);
        return { btn, handler };
    });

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
        fabricHandlers.forEach(({ btn, handler }) => btn.removeEventListener('click', handler));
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
            weaveTex?.dispose();
            envRT?.dispose();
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
    scene.add(group);

    const applyBannerViewport = (w) => {
        if (w < 768) {
            group.position.set(0, 0, 0);
            group.scale.setScalar(0.84);
            camera.position.z = 6.4;
        } else {
            group.position.set(-1.55, 0, 0);
            group.scale.setScalar(1);
            camera.position.z = 5.8;
        }
    };
    applyBannerViewport(w0);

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

    const onScrollTilt = () => {
        if (!isVisible || !isCoarse || isPageHidden) return;
        pointerY = Math.max(-0.85, Math.min(0.85, (window.scrollY % 600) / 300 - 0.6));
    };
    if (isCoarse) {
        window.addEventListener('scroll', onScrollTilt, { passive: true });
    }

    const onResize = () => {
        if (isDisposed || getComputedStyle(host).display === 'none') return;
        const w = Math.max(host.clientWidth, 1);
        const h = Math.max(host.clientHeight, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        applyBannerViewport(w);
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
        window.removeEventListener('scroll', onScrollTilt);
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
    if (prefersReducedMotion()) {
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
        const isNarrow = rect.width < 640;
        const centerX = rect.left + rect.width * 0.5;
        const halfSpan = Math.max(rect.width * 0.54, 1);

        items.forEach((item) => {
            const r = item.getBoundingClientRect();
            const itemCenter = r.left + r.width * 0.5;
            const rawNorm = (itemCenter - centerX) / halfSpan;
            const norm = Math.max(-1, Math.min(1, rawNorm));
            const absN = Math.abs(norm);
            const rotY = -norm * (isNarrow ? 8.5 : 12);
            const tz = (1 - absN) * (isNarrow ? 16 : 22) - 8;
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
    const envRT = createStudioEnvironment(renderer);
    if (envRT) {
        scene.environment = envRT.texture;
        scene.environmentIntensity = 0.8;
    }
    const weaveTex = createFabricWeaveTexture();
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
    renderer.toneMappingExposure = 1.06;
    renderer.domElement.className = 'w-full h-full block';
    canvasHost.innerHTML = '';
    canvasHost.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xf6f0e6, 0.88));
    const keyLight = new THREE.DirectionalLight(0xfff4e4, 1.85);
    keyLight.position.set(2.5, 5, 5.5);
    scene.add(keyLight);

    const terracottaRim = new THREE.PointLight(0xb5502f, 2.3, 14);
    terracottaRim.position.set(-3.8, 1.2, 2.2);
    scene.add(terracottaRim);

    const brassRim = new THREE.PointLight(0xd9b98c, 2.4, 14);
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

    const brassMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xd9b98c, roughness: 0.2, metalness: 0.88 }));
    const espressoMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x221d1b, roughness: 0.42, metalness: 0.2 }));

    const pedestal = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(3.0, 3.2, 0.22, 56)),
        trackMat(new THREE.MeshPhysicalMaterial({ color: 0x1b1715, roughness: 0.16, metalness: 0.25, clearcoat: 0.65 }))
    );
    pedestal.position.y = -1.45;
    scene.add(pedestal);

    const haloRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(3.04, 0.036, 14, 84)), brassMat);
    haloRing.rotation.x = Math.PI * 0.5;
    haloRing.position.y = -1.33;
    scene.add(haloRing);

    // Warm Flowing Silk Backdrop behind Shop Hanging Rail
    const shopSilkWave = createFlowingSilkWave3D(trackGeo, trackMat, weaveTex, {
        width: 8.8,
        height: 4.2,
        segX: w0 < 540 ? 20 : 38,
        segY: w0 < 540 ? 10 : 16,
        initialHex: '#B5502F',
    });
    shopSilkWave.mesh.position.set(0, 0.15, -2.1);
    scene.add(shopSilkWave.mesh);

    // Sculptural SADEEM Geometric Faceted Atelier Prism & Dual Gimbal Rings (left side)
    const prismGroup = new THREE.Group();
    prismGroup.position.set(-1.32, 0.0, 1.48);
    scene.add(prismGroup);

    const prismMat = trackMat(
        new THREE.MeshPhysicalMaterial({
            color: 0xb5502f,
            roughness: 0.24,
            metalness: 0.45,
            clearcoat: 0.85,
            clearcoatRoughness: 0.12,
            sheen: 0.6,
        })
    );
    const prismCore = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.46, 0)), prismMat);
    prismGroup.add(prismCore);

    const gimbalRing1 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.7, 0.02, 12, 56)), brassMat);
    gimbalRing1.rotation.set(Math.PI * 0.32, Math.PI * 0.2, 0);
    prismGroup.add(gimbalRing1);

    const gimbalRing2 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.86, 0.015, 10, 56)), brassMat);
    gimbalRing2.rotation.set(-Math.PI * 0.28, Math.PI * 0.4, 0);
    prismGroup.add(gimbalRing2);

    const prismBaseRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.62, 0.02, 12, 48)), brassMat);
    prismBaseRing.rotation.x = Math.PI * 0.5;
    prismBaseRing.position.set(-1.32, -1.32, 1.48);
    scene.add(prismBaseRing);

    // Overhead Circular Brushed Brass Hanging Rail + Hanging Swinging Glass Vitrines
    const carouselGroup = new THREE.Group();
    carouselGroup.position.set(0.34, 0.06, -0.22);
    scene.add(carouselGroup);

    const applyShopViewport = (w, h) => {
        const aspect = w / Math.max(h, 1);
        if (w < 640) {
            baseCamZ = 7.25;
            camera.fov = 44;
            camera.position.set(0, 0.36, baseCamZ);
            carouselGroup.position.set(0, -0.05, -0.15);
            prismGroup.position.set(-1.12, 0.82, 0.45);
            prismGroup.scale.setScalar(0.62);
            prismBaseRing.visible = false;
            pedestal.scale.setScalar(0.9);
        } else {
            baseCamZ = 5.75;
            camera.fov = 39;
            camera.position.set(0, 0.42, baseCamZ);
            carouselGroup.position.set(0.34, 0.06, -0.22);
            prismGroup.position.set(-1.32, 0.0, 1.48);
            prismGroup.scale.setScalar(1.0);
            prismBaseRing.visible = true;
            pedestal.scale.setScalar(1.0);
        }
        camera.aspect = aspect;
        camera.updateProjectionMatrix();
        camera.lookAt(0, 0.04, 0);
    };
    applyShopViewport(w0, h0);

    const panelRadius = 2.12;
    const overheadRail = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(panelRadius, 0.036, 14, 84)),
        brassMat
    );
    overheadRail.rotation.x = Math.PI * 0.5;
    overheadRail.position.y = 1.24;
    carouselGroup.add(overheadRail);

    const texLoader = new THREE.TextureLoader();
    const clickableMeshes = [];
    const slotSwingPivot = [];
    let isDisposed = false;
    let isPageHidden = false;
    let isVisible = true;
    let frameId = null;
    const t0 = performance.now();

    const renderOnce = () => {
        if (!isDisposed) renderer.render(scene, camera);
    };

    items.forEach((item, i) => {
        const angle = i * stepAngle;
        const slot = new THREE.Group();
        slot.position.set(Math.sin(angle) * panelRadius, 0, Math.cos(angle) * panelRadius);
        slot.rotation.y = angle;

        // Top pivot at the overhead rail y=1.24 so vitrine swings smoothly from brass hook
        const swingPivot = new THREE.Group();
        swingPivot.position.set(0, 1.24, 0);
        slot.add(swingPivot);

        const photoMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xf6f0e6, roughness: 0.3, metalness: 0.05 }));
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

        const vitrine = createGlassVitrineCard3D(trackGeo, trackMat, {
            width: 1.48,
            height: 1.94,
            brassMat,
            espressoMat,
            photoMat,
            modelIndex: i,
            withHook: true,
        });
        vitrine.group.position.set(0, -1.24, 0);
        swingPivot.add(vitrine.group);
        slotSwingPivot.push(swingPivot);
        clickableMeshes.push(...vitrine.hitMeshes);
        carouselGroup.add(slot);
    });

    let targetRotY = 0;
    let currentRotY = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragDistance = 0;
    let userLocked = false;
    const paletteCycle = ['#B5502F', '#5E6B3A', '#D9B98C', '#4A362C', '#B5502F'];
    let targetPrismColor = new THREE.Color('#B5502F');
    const raycaster = new THREE.Raycaster();
    const ndcPointer = new THREE.Vector2();

    const focusItem = (rawIdx) => {
        const idx = ((rawIdx % total) + total) % total;
        const desired = -idx * stepAngle;
        targetRotY += shortestAngleDiff(desired, targetRotY);
        syncActiveUI(idx);
        const nextHex = paletteCycle[idx % paletteCycle.length];
        targetPrismColor.set(nextHex);
        shopSilkWave.setColor(nextHex, reduced);
        if (reduced) {
            prismMat.color.copy(targetPrismColor);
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
        const sensitivity = e.pointerType === 'touch' ? 0.012 : 0.009;
        targetRotY += dx * sensitivity;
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
        applyShopViewport(w, h);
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
        weaveTex?.dispose();
        envRT?.dispose();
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
                const nextHex = paletteCycle[nearest % paletteCycle.length];
                targetPrismColor.set(nextHex);
                shopSilkWave.setColor(nextHex);
            }
        }
        const prevRotY = currentRotY;
        currentRotY += (targetRotY - currentRotY) * 0.1;
        const spinDelta = Math.max(-0.08, Math.min(0.08, currentRotY - prevRotY));
        carouselGroup.rotation.y = currentRotY;

        slotSwingPivot.forEach((pivot, i) => {
            pivot.rotation.z = spinDelta * 4.5 + Math.sin(t * 1.9 + i * 1.2) * 0.032;
        });

        prismMat.color.lerp(targetPrismColor, 0.06);
        prismCore.rotation.y = t * 0.72;
        prismCore.rotation.x = Math.sin(t * 0.85) * 0.25;
        prismGroup.position.y = Math.sin(t * 1.55) * 0.06;
        gimbalRing1.rotation.y = -t * 0.95;
        gimbalRing2.rotation.x = t * 0.78;
        shopSilkWave.update(t, 0, 0);

        renderer.render(scene, camera);
        frameId = requestAnimationFrame(animateShopRunway);
    }

    animateShopRunway();
}

export function initOutfitStudioHero() {
    const stage = document.querySelector('[data-outfit-studio]');
    if (!stage || stage.dataset.studioBound === '1') {
        return;
    }
    stage.dataset.studioBound = '1';

    const reduced = prefersReducedMotion();
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const modelLayers = Array.from(stage.querySelectorAll('[data-outfit-model]'));
    const desktopCards = Array.from(stage.querySelectorAll('[data-outfit-card]'));
    const mobileCards = Array.from(stage.querySelectorAll('[data-outfit-mobile-card]'));
    const filterBtns = Array.from(stage.querySelectorAll('[data-outfit-filter]'));
    const sizeBtns = Array.from(stage.querySelectorAll('[data-outfit-size]'));
    const parallaxLeft = stage.querySelector('[data-outfit-parallax="left"]');
    const parallaxRight = stage.querySelector('[data-outfit-parallax="right"]');

    const activeThumb = stage.querySelector('[data-outfit-active-thumb]');
    const activeTitle = stage.querySelector('[data-outfit-active-title]');
    const activePrice = stage.querySelector('[data-outfit-active-price]');
    const activeLink = stage.querySelector('[data-outfit-active-link]');

    if (!modelLayers.length) {
        return;
    }

    const total = modelLayers.length;
    const allCards = [...desktopCards, ...mobileCards];
    let activeIdx = 0;
    let activeFilter = 'all';
    let isHovered = false;
    let cycleTimer = null;

    const getVisibleIndices = () => {
        if (activeFilter === 'all') {
            return Array.from({ length: total }, (_, i) => i);
        }
        const indices = desktopCards
            .filter((btn) => btn.dataset.category === activeFilter)
            .map((btn) => Number(btn.dataset.outfitCard));
        return indices.length ? indices : Array.from({ length: total }, (_, i) => i);
    };

    const setOutfit = (rawIdx) => {
        const idx = ((rawIdx % total) + total) % total;
        activeIdx = idx;

        modelLayers.forEach((img, i) => {
            img.style.opacity = i === idx ? '1' : '0';
        });

        let activeMeta = null;
        allCards.forEach((card) => {
            const cardIdx = Number(card.dataset.outfitCard ?? card.dataset.outfitMobileCard);
            const isActive = cardIdx === idx;
            card.dataset.active = isActive ? '1' : '0';
            card.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            if (isActive && !activeMeta) {
                activeMeta = card.dataset;
            }
        });

        if (activeMeta) {
            if (activeThumb && activeMeta.garment) {
                activeThumb.src = activeMeta.garment;
                activeThumb.alt = activeMeta.title || '';
            }
            if (activeTitle && activeMeta.title) activeTitle.textContent = activeMeta.title;
            if (activePrice && activeMeta.price) activePrice.textContent = activeMeta.price;
            if (activeLink && activeMeta.url) activeLink.setAttribute('href', safeUrl(activeMeta.url));
        }
    };

    const applyFilter = (filter) => {
        activeFilter = filter;
        filterBtns.forEach((btn) => {
            const isActive = btn.dataset.outfitFilter === filter;
            btn.dataset.active = isActive ? '1' : '0';
            btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });

        allCards.forEach((card) => {
            const matches = filter === 'all' || card.dataset.category === filter;
            card.classList.toggle('opacity-30', !matches);
            card.classList.toggle('pointer-events-none', !matches);
        });

        const visible = getVisibleIndices();
        if (!visible.includes(activeIdx)) {
            setOutfit(visible[0]);
        }
    };

    const stopCycle = () => {
        if (cycleTimer !== null) {
            window.clearInterval(cycleTimer);
            cycleTimer = null;
        }
    };

    const startCycle = () => {
        stopCycle();
        if (reduced || document.hidden) return;
        cycleTimer = window.setInterval(() => {
            if (isHovered || document.hidden) return;
            const visible = getVisibleIndices();
            const pos = visible.indexOf(activeIdx);
            const nextIdx = visible[(pos + 1) % visible.length];
            setOutfit(nextIdx);
        }, 3500);
    };

    allCards.forEach((card) => {
        card.addEventListener('click', () => {
            const idx = Number(card.dataset.outfitCard ?? card.dataset.outfitMobileCard);
            if (!Number.isNaN(idx)) {
                setOutfit(idx);
                startCycle();
            }
        });
    });

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            applyFilter(btn.dataset.outfitFilter || 'all');
            startCycle();
        });
    });

    sizeBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            sizeBtns.forEach((b) => {
                const isActive = b === btn;
                b.dataset.active = isActive ? '1' : '0';
                b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            });
        });
    });

    const onEnter = () => {
        isHovered = true;
    };
    const onLeave = () => {
        isHovered = false;
        if (parallaxLeft) parallaxLeft.style.transform = '';
        if (parallaxRight) parallaxRight.style.transform = '';
    };
    const onPointerMove = (e) => {
        if (isCoarse || reduced) return;
        const rect = stage.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        if (parallaxLeft) {
            parallaxLeft.style.transform = `translate3d(${(nx * -18).toFixed(1)}px, calc(-50% + ${(ny * -10).toFixed(1)}px), 0)`;
        }
        if (parallaxRight) {
            parallaxRight.style.transform = `translate3d(${(nx * 18).toFixed(1)}px, calc(-50% + ${(ny * -10).toFixed(1)}px), 0)`;
        }
    };

    stage.addEventListener('pointerenter', onEnter, { passive: true });
    stage.addEventListener('pointerleave', onLeave, { passive: true });
    stage.addEventListener('pointermove', onPointerMove, { passive: true });

    const onVisibility = () => {
        if (document.hidden) stopCycle();
        else startCycle();
    };
    document.addEventListener('visibilitychange', onVisibility);

    window.addEventListener(
        'pagehide',
        () => {
            stopCycle();
            stage.removeEventListener('pointerenter', onEnter);
            stage.removeEventListener('pointerleave', onLeave);
            stage.removeEventListener('pointermove', onPointerMove);
            document.removeEventListener('visibilitychange', onVisibility);
        },
        { once: true }
    );

    setOutfit(0);
    startCycle();
}

export function initAtelier3D() {
    initOutfitStudioHero();
    initFashionTunnelHero3D();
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
