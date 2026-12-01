"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

type SimulationMode = "with" | "without";
type ZoneStatus = "optimal" | "dry" | "wet" | "syncing";

interface ZoneData {
  id: number;
  moisture: number;
  temp: number;
  status: ZoneStatus;
}

interface ConnectionLine {
  id: string;
  d: string;
  stroke: string;
  strokeWidth: number;
  dur: string;
}

const ZONE_COUNT = 10;

const createInitialZones = (): ZoneData[] =>
  Array.from({ length: ZONE_COUNT }, (_, idx) => ({
    id: idx + 1,
    moisture: 68 + (idx % 3),
    temp: 24,
    status: "optimal",
  }));

/**
 * Interactive 10-Zone Smart Greenhouse Wi-Fi Simulation Component for Next.js
 * Compares automated self-hotspot Wi-Fi mesh + Central HUB vs. manual zone-by-zone checks.
 */
export default function GreenhouseSimulation() {
  const [mode, setMode] = useState<SimulationMode>("with");
  const [zones, setZones] = useState<ZoneData[]>(createInitialZones);
  const [statusBannerText, setStatusBannerText] = useState<string>(
    "System Optimal: All 10 Wi-Fi nodes are connected via self-hotspot mesh to the Central HUB."
  );
  const [bannerAlert, setBannerAlert] = useState<"optimal" | "warning" | "critical">("optimal");
  const [workerIndex, setWorkerIndex] = useState<number>(0);
  const [workerPos, setWorkerPos] = useState<{ left: string; top: string }>({
    left: "25%",
    top: "10%",
  });
  const [svgLines, setSvgLines] = useState<ConnectionLine[]>([]);
  const [routerLineD, setRouterLineD] = useState<string>("");

  // DOM Refs for measuring dynamic SVG lines & worker position
  const stageRef = useRef<HTMLDivElement | null>(null);
  const greenhouseBoxRef = useRef<HTMLDivElement | null>(null);
  const hubCardRef = useRef<HTMLDivElement | null>(null);
  const routerCardRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const zoneCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  /**
   * Compute dynamic SVG curves connecting all 10 Sensor Nodes -> Central HUB -> Wi-Fi Router
   */
  const updateConnections = useCallback(() => {
    if (
      mode === "without" ||
      !stageRef.current ||
      !hubCardRef.current ||
      !routerCardRef.current
    ) {
      setSvgLines([]);
      setRouterLineD("");
      return;
    }

    const stageRect = stageRef.current.getBoundingClientRect();
    const hubRect = hubCardRef.current.getBoundingClientRect();
    const routerRect = routerCardRef.current.getBoundingClientRect();

    const hubX = hubRect.left - stageRect.left + hubRect.width / 2;
    const hubY = hubRect.top - stageRect.top + hubRect.height / 2;

    const routerX = routerRect.left - stageRect.left + routerRect.width / 2;
    const routerY = routerRect.top - stageRect.top + routerRect.height / 2;

    const nextLines: ConnectionLine[] = [];

    zones.forEach((zone, idx) => {
      const nodeEl = nodeRefs.current[idx];
      if (!nodeEl) return;

      const nodeRect = nodeEl.getBoundingClientRect();
      const startX = nodeRect.left - stageRect.left + nodeRect.width / 2;
      const startY = nodeRect.top - stageRect.top + nodeRect.height / 2;

      const ctrlX = (startX + hubX) / 2;
      const ctrlY = startY;
      const d = `M ${startX} ${startY} Q ${ctrlX} ${ctrlY}, ${hubX} ${hubY}`;

      const isUrgent = zone.status === "dry" || zone.status === "syncing";
      nextLines.push({
        id: `mesh-path-${zone.id}`,
        d,
        stroke: isUrgent ? "#1B5E20" : "#68c46c",
        strokeWidth: isUrgent ? 2.6 : 2,
        dur: `${1.4 + (zone.id % 4) * 0.25}s`,
      });
    });

    const midX = (hubX + routerX) / 2;
    const rPath = `M ${hubX} ${hubY} C ${midX} ${hubY}, ${midX} ${routerY}, ${routerX} ${routerY}`;

    setSvgLines(nextLines);
    setRouterLineD(rPath);
  }, [mode, zones]);

  /**
   * Compute manual worker badge coordinates over the active zone card
   */
  const updateWorkerPosition = useCallback((idx: number) => {
    const box = greenhouseBoxRef.current;
    const card = zoneCardRefs.current[idx];
    if (!box || !card) return;

    const boxRect = box.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();

    const leftPct = ((cardRect.left - boxRect.left + cardRect.width / 2) / boxRect.width) * 100;
    const topPct = ((cardRect.top - boxRect.top + cardRect.height / 2) / boxRect.height) * 100;

    setWorkerPos({ left: `${leftPct}%`, top: `${topPct}%` });
  }, []);

  // Re-measure SVG connections & worker coordinates whenever state or viewport resizes
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      updateConnections();
      if (mode === "without") {
        updateWorkerPosition(workerIndex);
      }
    });

    const handleResize = () => {
      updateConnections();
      if (mode === "without") {
        updateWorkerPosition(workerIndex);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
    };
  }, [mode, zones, workerIndex, updateConnections, updateWorkerPosition]);

  /**
   * Switch between WITH Smart Hub (Wi-Fi) and WITHOUT System (Manual)
   */
  const handleModeSwitch = (nextMode: SimulationMode) => {
    setMode(nextMode);

    if (nextMode === "with") {
      setBannerAlert("optimal");
      setStatusBannerText(
        "System Optimal: All 10 Wi-Fi nodes are connected via self-hotspot mesh to the Central HUB."
      );
      setZones((prev) =>
        prev.map((z) => ({
          ...z,
          moisture: 69,
          temp: 24,
          status: "optimal",
        }))
      );
    } else {
      setBannerAlert("warning");
      setStatusBannerText(
        "Manual Mode: No Wi-Fi Hub. Zones drift unevenly while a worker checks zone-by-zone."
      );
      setWorkerIndex(0);
      setZones((prev) =>
        prev.map((z, i) => {
          if (i === 1 || i === 4 || i === 7 || i === 8) {
            return { ...z, moisture: 38 + (i % 5), temp: 31, status: "dry" };
          }
          if (i === 2 || i === 6) {
            return { ...z, moisture: 88, temp: 22, status: "wet" };
          }
          return { ...z, moisture: 64, temp: 25, status: "optimal" };
        })
      );
    }
  };

  /**
   * Background simulation timers for live telemetry ticks (WITH) and manual worker walk (WITHOUT)
   */
  useEffect(() => {
    if (mode === "with") {
      const interval = setInterval(() => {
        setZones((prev) =>
          prev.map((z, idx) =>
            z.status === "optimal"
              ? { ...z, moisture: 68 + ((idx + Math.floor(Date.now() / 2000)) % 3) }
              : z
          )
        );
      }, 2500);
      return () => clearInterval(interval);
    }

    const workerTimer = setInterval(() => {
      setWorkerIndex((prevIdx) => {
        const nextIdx = (prevIdx + 1) % ZONE_COUNT;

        setZones((prevZones) =>
          prevZones.map((z, idx) => {
            // Worker fixes the zone they just inspected
            if (idx === prevIdx && z.status !== "optimal") {
              return { ...z, moisture: 68, temp: 24, status: "optimal" };
            }
            // Meanwhile another unattended zone drifts dry or overwatered
            const driftIdx = (prevIdx + 4) % ZONE_COUNT;
            if (idx === driftIdx && z.status === "optimal") {
              return {
                ...z,
                moisture: driftIdx % 2 === 0 ? 40 : 87,
                temp: driftIdx % 2 === 0 ? 31 : 22,
                status: driftIdx % 2 === 0 ? "dry" : "wet",
              };
            }
            return z;
          })
        );

        return nextIdx;
      });
    }, 1350);

    return () => clearInterval(workerTimer);
  }, [mode]);

  /**
   * Trigger a sudden heat/dryness spike across multiple zones
   */
  const triggerClimateSpike = () => {
    const targets = [1, 3, 5, 8]; // Zones 2, 4, 6, 9

    setZones((prev) =>
      prev.map((z, idx) =>
        targets.includes(idx) ? { ...z, moisture: 36, temp: 33, status: "dry" } : z
      )
    );

    if (mode === "with") {
      setBannerAlert("warning");
      setStatusBannerText(
        "Alert Received via Wi-Fi Mesh! Central HUB is auto-balancing all 10 zones simultaneously..."
      );

      setTimeout(() => {
        setZones((prev) =>
          prev.map((z, idx) =>
            targets.includes(idx) ? { ...z, moisture: 56, temp: 27, status: "syncing" } : z
          )
        );
      }, 700);

      setTimeout(() => {
        setZones((prev) =>
          prev.map((z) => ({ ...z, moisture: 69, temp: 24, status: "optimal" }))
        );
        setBannerAlert("optimal");
        setStatusBannerText(
          "Auto-Balanced in 1.5s! All 10 zones stabilized via HUB + Wi-Fi Router."
        );
      }, 1600);
    } else {
      setBannerAlert("critical");
      setStatusBannerText(
        "Heat Spike! No Wi-Fi alerts—worker must manually walk to each zone one by one."
      );
    }
  };

  /**
   * Trigger a single zone spike when clicked directly
   */
  const triggerSingleZoneSpike = (zoneId: number) => {
    setZones((prev) =>
      prev.map((z) =>
        z.id === zoneId ? { ...z, moisture: 39, temp: 32, status: "dry" } : z
      )
    );

    if (mode === "with") {
      setBannerAlert("warning");
      setStatusBannerText(
        `Node ${zoneId} alerted Central HUB via self-hotspot Wi-Fi. Auto-irrigating Zone ${zoneId}...`
      );

      setTimeout(() => {
        setZones((prev) =>
          prev.map((z) =>
            z.id === zoneId ? { ...z, moisture: 58, status: "syncing" } : z
          )
        );
      }, 550);

      setTimeout(() => {
        setZones((prev) =>
          prev.map((z) =>
            z.id === zoneId ? { ...z, moisture: 69, temp: 24, status: "optimal" } : z
          )
        );
        setBannerAlert("optimal");
        setStatusBannerText(
          `Zone ${zoneId} restored automatically! All 10 nodes remain synced.`
        );
      }, 1300);
    }
  };

  return (
    <section className="w-full max-w-6xl mx-auto px-0 sm:px-5 py-4 text-[#1B5E20] antialiased selection:bg-[#A5D6A7] selection:text-[#1B5E20]">
      {/* Scoped Keyframe Animations for SVG Wi-Fi Lines */}
      <style>{`
        @keyframes gsDashFlowToHub {
          to { stroke-dashoffset: -24; }
        }
        @keyframes gsDashFlowRouter {
          to { stroke-dashoffset: -28; }
        }
        .gs-wifi-line {
          stroke-dasharray: 6 6;
          animation: gsDashFlowToHub 0.9s linear infinite;
        }
        .gs-router-line {
          stroke-dasharray: 7 7;
          animation: gsDashFlowRouter 0.8s linear infinite;
        }
      `}</style>

      {/* Outer Card Container */}
      <div className="bg-white border-2 border-[#A5D6A7] rounded-3xl p-2 sm:p-6 shadow-sm">
        {/* Top Control Bar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-3 pb-4 mb-4 border-b border-[#A5D6A7]/60">
          {/* Segmented Mode Toggle */}
          <div
            className="inline-flex flex-col min-[480px]:flex-row p-1 rounded-2xl bg-[#E8F5E9] border border-[#A5D6A7] w-full sm:w-auto"
            role="group"
            aria-label="Simulation Mode"
          >
            <button
              type="button"
              onClick={() => handleModeSwitch("with")}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                mode === "with"
                  ? "bg-[#1B5E20] text-white shadow-sm"
                  : "text-[#1B5E20]/80 hover:text-[#1B5E20]"
              }`}
            >
              <svg
                className="w-4 h-4 text-[#A5D6A7] shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"
                />
              </svg>
              <span>WITH Smart Hub (Wi-Fi)</span>
            </button>

            <button
              type="button"
              onClick={() => handleModeSwitch("without")}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                mode === "without"
                  ? "bg-[#1B5E20] text-white shadow-sm"
                  : "text-[#1B5E20]/80 hover:text-[#1B5E20]"
              }`}
            >
              <svg
                className="w-4 h-4 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <span>WITHOUT System (Manual)</span>
            </button>
          </div>

          {/* Climate Spike Button */}
          <button
            type="button"
            onClick={triggerClimateSpike}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#E8F5E9] hover:bg-[#A5D6A7]/50 text-[#1B5E20] font-bold text-xs sm:text-sm border border-[#1B5E20]/40 transition-all active:scale-95 cursor-pointer"
          >
            <svg
              className="w-4 h-4 text-amber-600 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
            <span>Trigger Climate Spike</span>
          </button>
        </div>

        {/* Live Status Banner */}
        <div className="mb-5 rounded-2xl bg-[#E8F5E9] border border-[#A5D6A7] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                bannerAlert === "optimal"
                  ? "bg-[#66BB6A]"
                  : bannerAlert === "warning"
                  ? "bg-amber-500 animate-pulse"
                  : "bg-red-600 animate-ping"
              }`}
            />
            <span className="text-xs sm:text-sm font-bold text-[#1B5E20]">
              {statusBannerText}
            </span>
          </div>
          <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-white text-[#1B5E20] border border-[#A5D6A7]">
            {mode === "with" ? "Response: < 1.5s" : "Response: 45–90m"}
          </span>
        </div>

        {/* Interactive Stage */}
        <div ref={stageRef} className="relative">
          {/* Animated SVG Wi-Fi Lines & Flowing Data Packets */}
          <svg className="hidden xl:block absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible">
            {mode === "with" &&
              svgLines.map((line) => (
                <g key={line.id}>
                  <path
                    id={line.id}
                    d={line.d}
                    fill="none"
                    stroke={line.stroke}
                    strokeWidth={line.strokeWidth}
                    className="gs-wifi-line"
                    opacity={0.85}
                  />
                  <circle r="3.5" fill="#1B5E20">
                    <animateMotion dur={line.dur} repeatCount="indefinite">
                      <mpath href={`#${line.id}`} />
                    </animateMotion>
                  </circle>
                </g>
              ))}

            {mode === "with" && routerLineD && (
              <g>
                <path
                  id="gs-hub-router-path"
                  d={routerLineD}
                  fill="none"
                  stroke="#1B5E20"
                  strokeWidth={3}
                  className="gs-router-line"
                />
                <circle r="4.5" fill="#66BB6A" stroke="#1B5E20" strokeWidth={1.5}>
                  <animateMotion dur="1.1s" repeatCount="indefinite">
                    <mpath href="#gs-hub-router-path" />
                  </animateMotion>
                </circle>
              </g>
            )}
          </svg>

          <div className="flex flex-col xl:flex-row items-stretch xl:items-center gap-5 md:gap-7">
            {/* LEFT: 2x5 Greenhouse Floorplan Grid */}
            <div className="w-full min-w-0 xl:flex-1 relative">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2 px-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#1B5E20]">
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
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                  Greenhouse Floorplan (10 Zones)
                </span>
                <span className="text-[11px] font-semibold text-[#1B5E20]/70">
                  Tap any zone to test
                </span>
              </div>

              {/* Greenhouse Enclosure */}
              <div
                ref={greenhouseBoxRef}
                style={{
                  backgroundColor: "#E8F5E9",
                  backgroundImage:
                    "linear-gradient(to right, rgba(165, 214, 167, 0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(165, 214, 167, 0.35) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
                className="relative border-2 border-[#A5D6A7] rounded-2xl p-2.5 sm:p-4"
              >
                {/* 2 Columns x 5 Rows Grid */}
                <div className="grid grid-cols-1 min-[600px]:grid-cols-2 gap-2.5 sm:gap-3 relative z-0">
                  {zones.map((zone, index) => {
                    let borderClass = "border-[#A5D6A7]";
                    let badgeBg = "bg-[#E8F5E9] text-[#1B5E20]";
                    let statusLabel = "Optimal";
                    let indicatorDot = "bg-[#66BB6A]";

                    if (zone.status === "dry") {
                      borderClass = "border-amber-500 ring-2 ring-amber-200";
                      badgeBg = "bg-amber-100 text-amber-800";
                      statusLabel = "Dry Alert!";
                      indicatorDot = "bg-amber-500 animate-ping";
                    } else if (zone.status === "wet") {
                      borderClass = "border-sky-500 ring-2 ring-sky-200";
                      badgeBg = "bg-sky-100 text-sky-800";
                      statusLabel = "Overwatered";
                      indicatorDot = "bg-sky-500";
                    } else if (zone.status === "syncing") {
                      borderClass = "border-[#66BB6A] ring-2 ring-[#66BB6A]/40";
                      badgeBg = "bg-[#66BB6A]/20 text-[#1B5E20]";
                      statusLabel = "Balancing...";
                      indicatorDot = "bg-[#66BB6A] animate-ping";
                    }

                    const isLeftCol = index % 2 === 0;
                    const hubClearance = isLeftCol ? "xl:pr-10" : "xl:pl-10";

                    return (
                      <div
                        key={zone.id}
                        ref={(el) => {
                          zoneCardRefs.current[index] = el;
                        }}
                        onClick={() => triggerSingleZoneSpike(zone.id)}
                        className={`bg-white border-2 ${borderClass} rounded-2xl p-2.5 sm:p-3.5 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer select-none ${hubClearance}`}
                      >
                        <div className="flex items-center justify-between gap-1.5 mb-2">
                          <span className="text-xs font-extrabold text-[#1B5E20]">
                            Zone {zone.id}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${badgeBg}`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${indicatorDot}`} />
                            {statusLabel}
                          </span>
                        </div>

                        {/* Sensor Node Box */}
                        <div
                          ref={(el) => {
                            nodeRefs.current[index] = el;
                          }}
                          className="flex items-center justify-between bg-[#E8F5E9]/75 border border-[#A5D6A7]/80 rounded-xl px-2 sm:px-2.5 py-2"
                        >
                          <div className="flex items-center gap-1.5 sm:gap-2">
                            <div
                              className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center transition-colors ${
                                mode === "with"
                                  ? "bg-[#1B5E20] text-white"
                                  : "bg-gray-300 text-gray-600"
                              }`}
                            >
                              <svg
                                className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                viewBox="0 0 24 24"
                              >
                                <rect x="6" y="6" width="12" height="12" rx="2" />
                                <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
                              </svg>
                            </div>
                            <div>
                              <div className="text-[11px] font-extrabold text-[#1B5E20] leading-none">
                                Node {zone.id}
                              </div>
                              <div className="text-[10px] font-medium text-[#1B5E20]/70 mt-0.5">
                                {mode === "with" ? "Wi-Fi Mesh" : "Offline"}
                              </div>
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="text-xs sm:text-sm font-black text-[#1B5E20]">
                              {Math.round(zone.moisture)}%
                            </div>
                            <div className="text-[10px] font-semibold text-[#1B5E20]/65">
                              {zone.temp}°C
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* CENTRAL HUB (Centered at intersection of 2x5 grid) */}
                <div className="relative mx-auto mt-3 w-fit xl:absolute xl:m-0 xl:left-1/2 xl:top-1/2 xl:-translate-x-1/2 xl:-translate-y-1/2 z-20 transition-all duration-300">
                  {mode === "with" && (
                    <div className="absolute inset-0 rounded-2xl bg-[#66BB6A] animate-ping opacity-25" />
                  )}

                  <div
                    ref={hubCardRef}
                    className={`relative bg-white border-2 rounded-2xl px-3 py-2 sm:px-3.5 sm:py-2.5 shadow-lg text-center min-w-[82px] sm:min-w-[96px] transition-opacity ${
                      mode === "with"
                        ? "border-[#1B5E20] opacity-100"
                        : "border-gray-300 opacity-45"
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1 mb-0.5">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          mode === "with" ? "bg-[#66BB6A]" : "bg-red-500"
                        }`}
                      />
                      <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#1B5E20]/70">
                        Central
                      </span>
                    </div>
                    <div className="text-sm sm:text-base font-black text-[#1B5E20] tracking-tight leading-none">
                      HUB
                    </div>
                    <div
                      className={`text-[10px] font-bold mt-0.5 ${
                        mode === "with" ? "text-[#66BB6A]" : "text-red-600"
                      }`}
                    >
                      {mode === "with" ? "Mesh Active" : "Offline"}
                    </div>
                  </div>
                </div>

                {/* MANUAL WORKER BADGE (Visible in WITHOUT mode) */}
                <div
                  style={{
                    left: workerPos.left,
                    top: workerPos.top,
                    transition:
                      "left 0.65s cubic-bezier(0.4, 0, 0.2, 1), top 0.65s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease",
                  }}
                  className={`pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 ${
                    mode === "without" ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <div className="bg-amber-600 text-white rounded-full px-2.5 py-1 shadow-lg border-2 border-white flex items-center gap-1.5 whitespace-nowrap">
                    <svg
                      className="w-3.5 h-3.5 animate-bounce"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    <span className="text-[10px] font-extrabold">Manual Check</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: Wi-Fi Router + Live Metrics Card */}
            <div className="w-full xl:w-56 shrink-0 flex flex-col gap-3.5">
              {/* External Wi-Fi Router */}
              <div
                ref={routerCardRef}
                className={`relative z-20 bg-white border-2 rounded-2xl p-3.5 shadow-sm text-center w-full transition-all duration-300 ${
                  mode === "with"
                    ? "border-[#A5D6A7] opacity-100"
                    : "border-gray-300 opacity-45"
                }`}
              >
                <div className="flex justify-center items-end gap-3.5 h-6 mb-1">
                  <div className="w-1 h-5 bg-[#1B5E20] rounded-full -rotate-12 origin-bottom" />
                  <svg
                    className="w-5 h-5 text-[#66BB6A] mb-0.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"
                    />
                  </svg>
                  <div className="w-1 h-5 bg-[#1B5E20] rounded-full rotate-12 origin-bottom" />
                </div>

                <div className="bg-[#E8F5E9] border border-[#A5D6A7] rounded-xl py-1.5 px-3 mb-2">
                  <div className="flex justify-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#66BB6A] animate-ping" />
                    <span className="w-2 h-2 rounded-full bg-[#1B5E20]" />
                    <span className="w-2 h-2 rounded-full bg-[#66BB6A]" />
                  </div>
                </div>

                <h4 className="text-xs sm:text-sm font-extrabold text-[#1B5E20]">
                  Wi-Fi Router
                </h4>
                <p
                  className={`text-[11px] font-semibold mt-0.5 ${
                    mode === "with" ? "text-[#66BB6A]" : "text-red-600"
                  }`}
                >
                  {mode === "with" ? "Wi-Fi for Nodes & Hub" : "Disconnected"}
                </p>
                <span
                  className={`inline-block mt-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                    mode === "with"
                      ? "bg-[#E8F5E9] text-[#1B5E20] border-[#A5D6A7]"
                      : "bg-red-50 text-red-700 border-red-200"
                  }`}
                >
                  {mode === "with"
                    ? "Connected • Self-Hotspot"
                    : "Offline • Manual Checks"}
                </span>
              </div>

              {/* Live System Metrics Summary */}
              <div className="bg-[#E8F5E9]/80 border border-[#A5D6A7] rounded-2xl p-3.5 space-y-2.5">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#1B5E20]/75 border-b border-[#A5D6A7]/70 pb-1.5">
                  Live System Metrics
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#1B5E20]/80">
                    Network Sync
                  </span>
                  <span className="text-xs font-extrabold text-[#1B5E20]">
                    {mode === "with" ? "10 / 10 Nodes" : "0 / 10 Connected"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#1B5E20]/80">
                    Zone Uniformity
                  </span>
                  <span
                    className={`text-xs font-extrabold ${
                      mode === "with" ? "text-[#66BB6A]" : "text-amber-600"
                    }`}
                  >
                    {mode === "with" ? "99% Balanced" : "52% Uneven"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#1B5E20]/80">
                    Manual Labor
                  </span>
                  <span className="text-xs font-extrabold text-[#1B5E20]">
                    {mode === "with" ? "0 hrs / day" : "4.5 hrs / day"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Legend */}
        <div className="mt-4 pt-3 border-t border-[#A5D6A7]/60 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#1B5E20]/80">
          <div className="flex flex-wrap items-center gap-3.5">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-[#66BB6A]" /> Optimal (65–72%)
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Dry / Heat (&lt;45%)
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500" /> Overwatered (&gt;85%)
            </span>
          </div>
          <span className="font-medium text-[#1B5E20]/70">
            Self-Hotspot Wi-Fi Mesh Architecture
          </span>
        </div>
      </div>
    </section>
  );
}