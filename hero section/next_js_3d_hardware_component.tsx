"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * Interactive 3D Hardware Showcase Component for Next.js (App & Pages Router)
 * Renders the Central HUB, Wireless Sensor Node, Soil Probes,
 * animated Wi-Fi data packets, and floating live telemetry badges.
 */
export default function Hardware3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [moisture, setMoisture] = useState<string>("69%");

  // Live telemetry reading tick
  useEffect(() => {
    const readings = ["69%", "70%", "69%", "68%"];
    let idx = 0;
    const timer = setInterval(() => {
      idx = (idx + 1) % readings.length;
      setMoisture(readings[idx]);
    }, 2800);

    return () => clearInterval(timer);
  }, []);

  // Initialize Three.js 3D Scene
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 440;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 2.7, 7.6);
    camera.lookAt(0, 0.15, 0);

    // 2. Transparent WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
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

    // =========================================================================
    // 7. POINTER & TOUCH DRAG INTERACTION
    // =========================================================================
    let isDragging = false;
    let prevPointer = { x: 0, y: 0 };
    let targetRotY = -0.32;
    let targetRotX = 0.14;
    let currentRotY = -0.32;
    let currentRotX = 0.14;

    const onDown = (x: number, y: number) => {
      isDragging = true;
      prevPointer = { x, y };
    };

    const onMove = (x: number, y: number) => {
      if (!isDragging) return;
      const deltaX = x - prevPointer.x;
      const deltaY = y - prevPointer.y;
      targetRotY += deltaX * 0.008;
      targetRotX = Math.max(-0.25, Math.min(0.55, targetRotX + deltaY * 0.006));
      prevPointer = { x, y };
    };

    const onUp = () => {
      isDragging = false;
    };

    const handleMouseDown = (e: MouseEvent) => onDown(e.clientX, e.clientY);
    const handleMouseMove = (e: MouseEvent) => onMove(e.clientX, e.clientY);
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        onDown(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        onMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const domEl = renderer.domElement;
    domEl.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", onUp);
    domEl.addEventListener("touchstart", handleTouchStart, { passive: true });
    domEl.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", onUp);

    // Responsive Resize Observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Animation Loop
    let animFrameId: number;
    const animate = () => {
      animFrameId = requestAnimationFrame(animate);
      const time = performance.now() * 0.001;

      if (!isDragging) {
        targetRotY = -0.32 + Math.sin(time * 0.65) * 0.16;
      }

      currentRotY += (targetRotY - currentRotY) * 0.08;
      currentRotX += (targetRotX - currentRotX) * 0.08;

      hardwareGroup.rotation.y = currentRotY;
      hardwareGroup.rotation.x = currentRotX;

      hubGroup.position.y = -0.25 + Math.sin(time * 1.8) * 0.04;
      nodeGroup.position.y = 0.05 + Math.cos(time * 2.1) * 0.05;

      dataPackets.forEach((pkt) => {
        pkt.progress = (pkt.progress + 0.0065) % 1;
        pkt.mesh.position.copy(wifiCurve.getPointAt(pkt.progress));
      });

      renderer.render(scene, camera);
    };
    animate();

    // Cleanup on Unmount
    return () => {
      cancelAnimationFrame(animFrameId);
      domEl.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", onUp);
      domEl.removeEventListener("touchstart", handleTouchStart);
      domEl.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", onUp);
      window.removeEventListener("resize", handleResize);
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      style={{
        backgroundColor: "#E8F5E9",
        backgroundImage:
          "radial-gradient(circle at 50% 45%, rgba(255,255,255,0.9) 0%, rgba(232,245,233,0.6) 60%, rgba(165,214,167,0.35) 100%), linear-gradient(to right, rgba(165,214,167,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(165,214,167,0.35) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 28px 28px, 28px 28px",
      }}
      className="relative w-full max-w-2xl mx-auto h-[380px] sm:h-[460px] border-2 border-[#A5D6A7] rounded-3xl shadow-xl overflow-hidden select-none"
    >
      {/* Floating Status Badge 1 (Top-Left: Live Node Moisture) */}
      <div className="pointer-events-none absolute top-4 left-4 sm:top-5 sm:left-5 z-20 bg-white/95 backdrop-blur-md border-2 border-[#A5D6A7] rounded-2xl px-3.5 py-2.5 shadow-lg flex items-center gap-3 animate-bounce [animation-duration:4s]">
        <div className="w-9 h-9 rounded-xl bg-[#E8F5E9] border border-[#A5D6A7] flex items-center justify-center shrink-0">
          <svg className="w-5 h-5 text-[#66BB6A]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
          </svg>
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#66BB6A] animate-ping" />
            <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#1B5E20]/70">
              Zone 4 Node
            </span>
          </div>
          <div className="text-xs sm:text-sm font-black text-[#1B5E20]">
            Moisture: <span>{moisture}</span> •{" "}
            <span className="text-[#66BB6A]">Synced</span>
          </div>
        </div>
      </div>

      {/* Floating Status Badge 2 (Top-Right: Temperature Pill) */}
      <div className="hidden sm:flex pointer-events-none items-center gap-2 absolute top-5 right-5 z-20 bg-white/95 border border-[#A5D6A7] rounded-full px-3.5 py-1.5 shadow-sm">
        <span className="w-2 h-2 rounded-full bg-[#66BB6A]" />
        <span className="text-xs font-extrabold text-[#1B5E20]">
          24.2°C Optimal
        </span>
      </div>

      {/* Floating Status Badge 3 (Bottom-Right: Central Hub Mesh) */}
      <div className="pointer-events-none absolute bottom-4 right-4 sm:bottom-5 sm:right-5 z-20 bg-[#1B5E20] text-white border-2 border-[#66BB6A] rounded-2xl px-3.5 py-2.5 shadow-xl flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
          <svg
            className="w-4 h-4 text-[#A5D6A7]"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.4}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"
            />
          </svg>
        </div>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#A5D6A7]">
            Central Hub Mesh
          </div>
          <div className="text-xs sm:text-sm font-extrabold">
            10 / 10 Zones Online
          </div>
        </div>
      </div>

      {/* Bottom-Left Interactive Hint */}
      <div className="pointer-events-none absolute bottom-4 left-4 sm:bottom-5 sm:left-5 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 border border-[#A5D6A7] text-[11px] font-bold text-[#1B5E20]/80">
        <svg
          className="w-3.5 h-3.5 text-[#66BB6A]"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          />
        </svg>
        <span>Drag to rotate 3D</span>
      </div>

      {/* Three.js Canvas Mount */}
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
      />
    </div>
  );
}