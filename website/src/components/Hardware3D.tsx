"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Droplet, Radio } from "lucide-react";
import { useTranslation } from "react-i18next";
import * as THREE from "three";

export default function Hardware3D() {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const rotateRef = useRef<((angle: number) => void) | null>(null);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      queueMicrotask(() => setAvailable(false));
      return;
    }
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 2.7, 7.6);
    camera.lookAt(0, 0.15, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);
    // 3. Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.78);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xa5d6a7, 0.45);
    hemiLight.position.set(0, 8, 0);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.85);
    dirLight.position.set(4.5, 8.5, 5.5);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.camera.near = 1;
    dirLight.shadow.camera.far = 20;
    scene.add(dirLight);

    // Ground Shadow Catcher
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.ShadowMaterial({ opacity: 0.11 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.25;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // Parent Rotatable Group
    const hardwareGroup = new THREE.Group();
    scene.add(hardwareGroup);

    // Green Color Palette Materials
    const matWhite = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.25,
      metalness: 0.05,
    });
    const matMint = new THREE.MeshStandardMaterial({
      color: 0xe8f5e9,
      roughness: 0.35,
      metalness: 0.05,
    });
    const matSage = new THREE.MeshStandardMaterial({
      color: 0xa5d6a7,
      roughness: 0.4,
      metalness: 0.08,
    });
    const matLeaf = new THREE.MeshStandardMaterial({
      color: 0x66bb6a,
      roughness: 0.3,
      metalness: 0.1,
      emissive: 0x2e7d32,
      emissiveIntensity: 0.22,
    });
    const matForest = new THREE.MeshStandardMaterial({
      color: 0x1b5e20,
      roughness: 0.35,
      metalness: 0.12,
    });
    const matDarkScreen = new THREE.MeshStandardMaterial({
      color: 0x0f3813,
      roughness: 0.15,
      metalness: 0.2,
    });
    const matProbeMetal = new THREE.MeshStandardMaterial({
      color: 0x263238,
      roughness: 0.25,
      metalness: 0.75,
    });

    // =========================================================================
    // 4. CENTRAL HUB (Left Unit)
    // =========================================================================
    const hubGroup = new THREE.Group();
    hubGroup.position.set(-1.35, -0.25, 0);
    hardwareGroup.add(hubGroup);

    const hubBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 0.52, 1.5),
      matForest
    );
    hubBase.castShadow = true;
    hubBase.receiveShadow = true;
    hubGroup.add(hubBase);

    const hubLid = new THREE.Mesh(
      new THREE.BoxGeometry(2.06, 0.16, 1.56),
      matWhite
    );
    hubLid.position.y = 0.32;
    hubLid.castShadow = true;
    hubGroup.add(hubLid);

    // OLED Status Screen
    const screenFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.22, 0.04, 0.84),
      matDarkScreen
    );
    screenFrame.position.set(0, 0.41, 0.05);
    hubGroup.add(screenFrame);

    // Telemetry Bars inside Screen
    [
      { x: -0.32, w: 0.14, d: 0.35, mat: matSage },
      { x: -0.1, w: 0.14, d: 0.52, mat: matLeaf },
      { x: 0.12, w: 0.14, d: 0.42, mat: matWhite },
      { x: 0.34, w: 0.14, d: 0.58, mat: matLeaf },
    ].forEach((b) => {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(b.w, 0.02, b.d), b.mat);
      bar.position.set(b.x, 0.43, 0.05);
      hubGroup.add(bar);
    });

    // Dual Wi-Fi Antennas
    [-0.58, 0.58].forEach((xPos) => {
      const antGroup = new THREE.Group();
      antGroup.position.set(xPos, 0.38, -0.58);
      antGroup.rotation.z = xPos < 0 ? 0.12 : -0.12;

      const mast = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.055, 0.95, 16),
        matForest
      );
      mast.position.y = 0.45;
      mast.castShadow = true;
      antGroup.add(mast);

      const tip = new THREE.Mesh(
        new THREE.SphereGeometry(0.065, 16, 16),
        matLeaf
      );
      tip.position.y = 0.94;
      antGroup.add(tip);

      hubGroup.add(antGroup);
    });

    // Front Status LEDs
    [-0.25, 0, 0.25].forEach((xPos, idx) => {
      const led = new THREE.Mesh(
        new THREE.SphereGeometry(0.042, 12, 12),
        idx === 1 ? matWhite : matLeaf
      );
      led.position.set(xPos, 0.05, 0.76);
      hubGroup.add(led);
    });

    // =========================================================================
    // 5. WIRELESS SENSOR NODE (Right Unit)
    // =========================================================================
    const nodeGroup = new THREE.Group();
    nodeGroup.position.set(1.55, 0.05, 0.15);
    hardwareGroup.add(nodeGroup);

    const nodeBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 0.38, 1.05),
      matForest
    );
    nodeBody.castShadow = true;
    nodeGroup.add(nodeBody);

    const nodeCap = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.12, 1.1),
      matWhite
    );
    nodeCap.position.y = 0.24;
    nodeCap.castShadow = true;
    nodeGroup.add(nodeCap);

    const solarPad = new THREE.Mesh(
      new THREE.BoxGeometry(0.72, 0.03, 0.72),
      matMint
    );
    solarPad.position.y = 0.31;
    nodeGroup.add(solarPad);

    const nodeLed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.04, 20),
      matLeaf
    );
    nodeLed.position.y = 0.32;
    nodeGroup.add(nodeLed);

    // Twin Soil Moisture Probe Prongs
    [-0.2, 0.2].forEach((xPos) => {
      const probe = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.025, 0.85, 14),
        matProbeMetal
      );
      probe.position.set(xPos, -0.58, 0);
      probe.castShadow = true;
      nodeGroup.add(probe);
    });

    // =========================================================================
    // 6. WIRELESS SELF-HOTSPOT ARC & FLOWING PACKETS
    // =========================================================================
    const wifiCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(1.15, 0.38, 0.1),
      new THREE.Vector3(0.1, 1.35, 0.05),
      new THREE.Vector3(-0.75, 0.45, 0.0)
    );

    const lineGeo = new THREE.BufferGeometry().setFromPoints(
      wifiCurve.getPoints(36)
    );
    const lineMat = new THREE.LineDashedMaterial({
      color: 0x66bb6a,
      dashSize: 0.14,
      gapSize: 0.1,
      transparent: true,
      opacity: 0.85,
    });
    const wifiLine = new THREE.Line(lineGeo, lineMat);
    wifiLine.computeLineDistances();
    hardwareGroup.add(wifiLine);

    const dataPackets: { mesh: THREE.Mesh; progress: number }[] = [];
    for (let i = 0; i < 4; i++) {
      const packetMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.068, 16, 16),
        i % 2 === 0 ? matForest : matLeaf
      );
      hardwareGroup.add(packetMesh);
      dataPackets.push({ mesh: packetMesh, progress: i * 0.25 });
    }


    const canvas = renderer.domElement;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let angle = -0.32;
    let pointerX = 0;
    let pointerId: number | null = null;
    let visible = true;
    let frame = 0;

    function draw(now = performance.now()) {
      const time = motion.matches ? 0 : now / 1000;
      hardwareGroup.rotation.set(0.14, angle, 0);
      hubGroup.position.y = -0.25 + Math.sin(time * 1.8) * 0.04;
      nodeGroup.position.y = 0.05 + Math.sin(time * 2.1) * 0.05;
      for (const packet of dataPackets) {
        wifiCurve.getPointAt((packet.progress + time * 0.38) % 1, packet.mesh.position);
      }
      renderer.render(scene, camera);
    }

    function tick(now: number) {
      draw(now);
      frame = requestAnimationFrame(tick);
    }

    function updateMotion() {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden) return;
      draw();
      if (!motion.matches) frame = requestAnimationFrame(tick);
    }

    function rotate(delta: number) {
      angle += delta;
      draw();
    }
    rotateRef.current = rotate;

    const onDown = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return;
      pointerId = event.pointerId;
      pointerX = event.clientX;
      canvas.setPointerCapture(pointerId);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;
      rotate((event.clientX - pointerX) * 0.008);
      pointerX = event.clientX;
    };
    const onEnd = () => { pointerId = null; };
    const onLoss = () => { setAvailable(false); };

    const size = new ResizeObserver(() => {
      const { width, height } = container.getBoundingClientRect();
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.zoom = Math.min(1.12, width / height);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      draw();
    });
    size.observe(container);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateMotion();
    });
    visibility.observe(container);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("lostpointercapture", onEnd);
    canvas.addEventListener("webglcontextlost", onLoss);
    motion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateMotion);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      size.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("lostpointercapture", onEnd);
      canvas.removeEventListener("webglcontextlost", onLoss);
      motion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateMotion);
      rotateRef.current = null;
      const materials = new Set<THREE.Material>();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          object.geometry.dispose();
          const list = Array.isArray(object.material) ? object.material : [object.material];
          for (const material of list) materials.add(material);
        }
      });
      materials.forEach((material) => material.dispose());
      dirLight.shadow.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [available]);

  return (
    <figure className="relative m-0 isolate overflow-hidden rounded-[1.75rem] border border-[#b7d4be] bg-[#e5f3e8] text-[#194c29]"
      style={{ backgroundImage: "linear-gradient(#99bf9f40 1px, transparent 1px),linear-gradient(90deg,#99bf9f40 1px, transparent 1px)", backgroundSize: "28px 28px" }}>
      <figcaption className="absolute inset-x-4 top-4 z-10 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs sm:inset-x-6 sm:top-6">
        <span className="rounded-full border border-[#bad4c1] bg-white/95 px-2.5 py-1.5 sm:px-3.5 sm:py-2.5 font-semibold">{t("model.demo")}</span>
        <span className="rounded-full border border-[#bad4c1] bg-white/95 px-2.5 py-1.5 sm:px-3.5 sm:py-2.5 font-medium">24.2 °C</span>
      </figcaption>
      {available ? (
        <div ref={containerRef} role="img" aria-label={t("model.description")}
          className="h-[320px] w-full cursor-grab touch-pan-y active:cursor-grabbing sm:h-[390px]" />
      ) : (
        <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 px-6 pb-5 pt-20 text-center sm:min-h-[390px]">
          <Image unoptimized src="/images/product-logo.jpg" alt="" width={104} height={104} className="rounded-xl object-contain" />
          <p className="max-w-xs text-sm">{t("model.description")}</p>
        </div>
      )}
      <div className="relative flex flex-wrap justify-between gap-4 border-t border-[#bad4c1] bg-white/90 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-2"><Droplet size={20} aria-hidden="true" /><div><span className="block text-xs">{t("model.node")}</span><strong className="text-sm">{t("model.moisture")} 69%</strong></div></div>
        <div className="flex items-center gap-2"><Radio size={20} aria-hidden="true" /><div><span className="block text-xs">{t("model.hub")}</span><strong className="text-sm">{t("model.zones")}</strong></div></div>
      </div>
      {available && (
        <div className="absolute left-4 top-[255px] flex items-center gap-2 rounded-full border border-[#bad4c1] bg-white/95 px-1 sm:left-6 sm:top-[326px]">
          <button type="button" aria-label={t("model.left")} className="grid size-10 place-items-center rounded-full" onClick={() => rotateRef.current?.(-Math.PI / 8)}><ChevronLeft size={18} /></button>
          <span className="text-xs font-semibold">{t("model.hint")}</span>
          <button type="button" aria-label={t("model.right")} className="grid size-10 place-items-center rounded-full" onClick={() => rotateRef.current?.(Math.PI / 8)}><ChevronRight size={18} /></button>
        </div>
      )}
    </figure>
  );
}
