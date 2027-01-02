"use client";

import { useEffect, useState } from "react";

const flightPathToTitle = (x: number, y: number) =>
  `M 1120 95 C 930 20 780 150 650 270 C 540 370 690 430 720 315 C 750 200 520 180 550 310 C 580 440 390 430 420 275 C 450 140 260 80 140 65 C 105 55 80 35 ${x} ${y}`;

export function BeeIntro() {
  const [introFinished, setIntroFinished] = useState(false);
  const flightPath = flightPathToTitle(50, 18);

  useEffect(() => {
    const svg = document.getElementById("bee-intro-svg");
    const titleW = document.getElementById("webee-logo-w");

    const updateFlightPath = () => {
      if (!svg || !titleW) return;
      const svgBounds = svg.getBoundingClientRect();
      const titleBounds = titleW.getBoundingClientRect();
      const targetX =
        ((titleBounds.left + titleBounds.width / 2 - svgBounds.left) /
          svgBounds.width) *
        1200;
      const targetY =
        ((titleBounds.top + titleBounds.height * 0.2 - svgBounds.top) /
          svgBounds.height) *
        700;
      const measuredPath = flightPathToTitle(targetX, targetY);
      document.getElementById("beeTrailPath")?.setAttribute("d", measuredPath);
      document.getElementById("introBeeMotion")?.setAttribute("path", measuredPath);
    };

    updateFlightPath();
    window.addEventListener("resize", updateFlightPath);

    const motion = document.getElementById("introBeeMotion");
    let finishTimer = 0;
    const handleMotionEnd = () => {
      titleW?.classList.add("intro-landed");
      finishTimer = window.setTimeout(() => {
        setIntroFinished(true);
        window.removeEventListener("resize", updateFlightPath);
      }, 900);
    };
    motion?.addEventListener("endEvent", handleMotionEnd);

    return () => {
      window.removeEventListener("resize", updateFlightPath);
      motion?.removeEventListener("endEvent", handleMotionEnd);
      window.clearTimeout(finishTimer);
    };
  }, []);

  return (
    <div
      id="bee-intro"
      className={`fixed inset-0 z-50 bg-[#050505] transition-colors duration-1000 ${
        introFinished ? "intro-finished" : ""
      }`}
    >
      <svg
        id="bee-intro-svg"
        className="fixed inset-0 w-full h-full"
        viewBox="0 0 1200 700"
        preserveAspectRatio="none"
        style={{ overflow: "visible" }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bgGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1a0a2e" />
            <stop offset="50%" stop-color="#0d0d16" />
            <stop offset="100%" stop-color="#1a0a2e" />
          </linearGradient>
          <radialGradient id="honeyGlowGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFD700" />
            <stop offset="40%" stop-color="#F5C84C" stop-opacity="0.55" />
            <stop offset="100%" stop-color="#D4A017" stop-opacity="0" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect id="beeIntroBackdrop" width="1200" height="700" fill="#050505" />

        <circle
          cx="600"
          cy="350"
          r="260"
          fill="url(#honeyGlowGradient)"
          opacity="0.18"
        />

        <g
          id="beeGroup"
        >
          <animateMotion
            begin="0s"
            dur="10.5s"
            fill="freeze"
            calcMode="linear"
            keyTimes="0;0.12;0.24;0.36;0.5;0.625;0.75;0.875;1"
            keyPoints="0;0.145;0.348;0.551;0.655;0.741;0.827;0.914;1"
            path="M 900,-40 C 780,10 650,30 530,70 C 340,120 140,100 0,-50 C 150,-10 380,0 530,70 C 440,95 350,145 295,185 L 365,405 L 435,185 L 505,405 L 575,185"
          />
          <g transform="scale(0.55)">
          <g fill="#F5C84C">
            <path d="m108.9 137.3c0-0.3 1.5-2.6 5.2-3.1 15.7-2.2 29.9 28.8 28.9 30.3-1 1.5-8.5 8.6-12.1 9.5-3.6 0.8-7.2 3.2-8.8 3.2-1.7-0.1-7.1 0.5-7.3-0.7-0.1-1.2-2.7-15.4-2.7-20 0-4.6-0.2-13.2-0.9-14.6-0.7-1.4-2.3-4.5-2.3-4.5z" />
            <path d="m115.6 138.6c-3.2-3.6-9.8-6.9-18.8-4.6-9 2.3-24.6 13.4-24 31.9 0.5 18.6 10.7 29.8 13.7 32.2 1.8 1.5 3.6-1.1 6.2-4 0.7-0.7 3.9-4.8 5.7-6.7 3.9-4.2 8.9-15.8 8.9-15.8 0 0 0.1 7-5 16.4 7.5-4.8 19.8-15.8 21.2-24.8 2.2-13.6-4.8-21.1-7.9-24.6z" />
            <path d="m143 137.4c0 0 15.9-0.8 19.4 0 3.4 0.8 17.5 2.8 26.8 17.8 7 11.2 5.3 29.7 3.2 35.2-2 5.4-12.6 20.3-12.6 20.3l-18.8-11.8c-1.2-0.4-9.4-6.4-10.5-8.1-1.1-1.7-2.1-1.3-3.8-4.6-1.8-3.3-2.6-4.5-3.7-6.6-3.6-6.8-6-3.2-7.1-3.2h-4.6c0 0 7.2-22.7 5.9-28.5-1.3-5.8-4.3-12.9-4.3-12.9z" />
            <path d="m85.6 158c0 0-9.3-1-19.1 4.8-13 7.6-19.1 14.4-18.9 17.5 0.2 3.2 3.5 4.1 6.1 0.7 2.6-3.5 1.7-5.8 1.7-5.8 0 0 10.4-11.2 19.3-13.4 8.3-2.1 12.9-1.2 12.9-1.2l3.5-2.4z" />
            <path d="m91.3 149.8c-4.1 1-7.6 5-8.2 14.7-0.7 11.2-0.4 15.1 5.5 11.7 7.1-4.1 11.1-12.8 10.4-20.2-0.5-5-3.2-7.3-7.6-6.3z" />
            <path d="m82.9 142.2c0 0-7.1-6.1-18.5-6.9-15-1.1-23.9 0.9-25.5 3.6-1.6 2.7 0.5 5.4 4.6 4-1.4 4.7-3.8 4.7-3.8 0 0 14.9-3.3 23.5 0 8 3 11.3 6.3 11.3 6.3h4.3z" />
            <path d="m111.2 135.3c0 0 13 0.5 17.1 10.2 9.1 21.4-13.8 31.6-13.8 31.6 0 0 18.6 4.9 26.4-2.4 7.8-7.3 14.4-20.9 5.1-34.4-9.3-13.5-24.1-13.5-34.7-4.9z" />
            <path d="m143.8 137.4c0 0 8.1-1.2 15.5 4.3 7.3 5.5 9.1 22.7 2.8 31.8-6.9 10-16.3 11-16.3 11l-4.2-7.1c0 0 12.7-6 14.5-16.5 1.8-10.5-2.5-20.7-12.4-23.6z" />
            <path d="m157 137.1c0 0 15.2 2.4 17.7 16.9 2.5 14.5-3.3 25-8.6 28.9-10.1 7.5-18.3 5-18.3 5 0 0 7 7.2 9.5 8.7 0.8 0.5 28.5-6.2 28-33.1-0.2-10.5-4-26.7-28.2-26.5z" />
            <path d="m187 152.2c0 0 9.1 21.1 2.3 33.3-7.1 12.6-15.9 15.5-21.6 15.1-4.6-0.3-4.4-0.5-4.4-0.5 0 0 13.6 14.4 14.4 19.9 0.8 5.5 0 1.7 2.1-2.3 2.1-4 15.9-11.7 17.5-29.4 1.5-17-1.6-24.5-10.3-36.1z" />
            <circle r="3.3" cy="161.2" cx="90.5" fill="#fff" />
          </g>

          <g id="wing1" style={{ animation: "flapWings 0.6s ease-in-out infinite" }}>
            <path
              d="M35.4 10.7C28 16.7 24.1 31.2 24.1 31.7a106.4 106.4 0 0 1 1.1 0.6c1.1 0.6 2.5 2.4 2.5 2.4l1-0.3 8.2-3.2C41.9 28.8 51.6 21.1 51.6 12.7 51.6 4.8 42.9 4.8 35.4 10.7Z"
              fill="#000"
            />
            <path
              id="inside-wing1"
              fill="#EAEAEA"
              d="m35.9 29.1c-2.9 1.3-5.8 2.4-7.6 3-0.1 0-0.6 0.3-1 0.5-1-1.2-2.1-1.7-2.4-1.8 1.6-3.6 6.7-14 12.1-18.3 2.9-2.3 6.2-3.7 8.7-3.7 1.2 0 2.1 0.3 2.7 0.9 0.7 0.6 1 1.7 1 3.1 0 7.1-8.9 14.3-13.4 16.4z"
            />
          </g>

          <g id="wing2" style={{ animation: "flapWings 0.6s ease-in-out infinite" }}>
            <path
              d="m27.3 1.3c-6.5 4.6-8.3 16.8-7.9 22.3 0.3 4.1 1 7.7 1.3 9.5 0.5-0.1 1 0 1.6 0.1 0.1 0.1 0.3 0.1 0.4 0.1 1.4 0.2 1.6 0.8 1.6 0.9 0.3-0.2 0.5-0.4 0.8-0.7 0 0 9.4-10.8 10.8-20.2C37.3 4 33.5-3.1 27.3 1.3Z"
              fill="#000"
            />
          </g>
          </g>
        </g>

        <path
          id="honeyW"
          d="M 360 280 L 430 500 L 500 280 L 570 500 L 640 280"
          fill="none"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke="#D99A17"
          stroke-width="48"
          opacity="0.1"
        />

        <linearGradient id="honeyGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFE99A" />
          <stop offset="35%" stop-color="#F5C84C" />
          <stop offset="100%" stop-color="#D99A17" />
        </linearGradient>

        <filter id="honeyTrailGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <path
          d="M 360 280 L 430 500 L 500 280 L 570 500 L 640 280"
          fill="none"
          stroke="url(#honeyGradient)"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="38"
          stroke-dasharray="1000"
          stroke-dashoffset="1000"
          filter="url(#honeyTrailGlow)"
          opacity="0"
          style={{ display: "none" }}
        >
          <animate
            attributeName="stroke-dashoffset"
            from="1000"
            to="0"
            begin="5.25s"
            dur="4.15s"
            fill="freeze"
          />
          <animate
            attributeName="opacity"
            from="0"
            to="1"
            begin="5.25s"
            dur="0.8s"
            fill="freeze"
          />
        </path>

        <path
          d="M 360 280 L 430 500 L 500 280 L 570 500 L 640 280"
          fill="none"
          stroke="#F5C84C"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="38"
          opacity="0"
          style={{ display: "none" }}
        >
          <animate
            attributeName="opacity"
            from="0"
            to="1"
            begin="9.3s"
            dur="0.6s"
            fill="freeze"
          />
        </path>

        <g
          id="bee-landing"
          transform="translate(570, 500)"
          style={{
            display: "none",
          }}
        >
          <g fill="#F5C84C">
            <path d="m108.9 137.3c0-0.3 1.5-2.6 5.2-3.1 15.7-2.2 29.9 28.8 28.9 30.3-1 1.5-8.5 8.6-12.1 9.5-3.6 0.8-7.2 3.2-8.8 3.2-1.7-0.1-7.1 0.5-7.3-0.7-0.1-1.2-2.7-15.4-2.7-20 0-4.6-0.2-13.2-0.9-14.6-0.7-1.4-2.3-4.5-2.3-4.5z" />
            <path d="m115.6 138.6c-3.2-3.6-9.8-6.9-18.8-4.6-9 2.3-24.6 13.4-24 31.9 0.5 18.6 10.7 29.8 13.7 32.2 1.8 1.5 3.6-1.1 6.2-4 0.7-0.7 3.9-4.8 5.7-6.7 3.9-4.2 8.9-15.8 8.9-15.8 0 0 0.1 7-5 16.4 7.5-4.8 19.8-15.8 21.2-24.8 2.2-13.6-4.8-21.1-7.9-24.6z" />
            <path d="m143 137.4c0 0 15.9-0.8 19.4 0 3.4 0.8 17.5 2.8 26.8 17.8 7 11.2 5.3 29.7 3.2 35.2-2 5.4-12.6 20.3-12.6 20.3l-18.8-11.8c-1.2-0.4-9.4-6.4-10.5-8.1-1.1-1.7-2.1-1.3-3.8-4.6-1.8-3.3-2.6-4.5-3.7-6.6-3.6-6.8-6-3.2-7.1-3.2h-4.6c0 0 7.2-22.7 5.9-28.5-1.3-5.8-4.3-12.9-4.3-12.9z" />
            <path d="m85.6 158c0 0-9.3-1-19.1 4.8-13 7.6-19.1 14.4-18.9 17.5 0.2 3.2 3.5 4.1 6.1 0.7 2.6-3.5 1.7-5.8 1.7-5.8 0 0 10.4-11.2 19.3-13.4 8.3-2.1 12.9-1.2 12.9-1.2l3.5-2.4z" />
            <path d="m91.3 149.8c-4.1 1-7.6 5-8.2 14.7-0.7 11.2-0.4 15.1 5.5 11.7 7.1-4.1 11.1-12.8 10.4-20.2-0.5-5-3.2-7.3-7.6-6.3z" />
            <path d="m82.9 142.2c0 0-7.1-6.1-18.5-6.9-15-1.1-23.9 0.9-25.5 3.6-1.6 2.7 0.5 5.4 4.6 4-1.4 4.7-3.8 4.7-3.8 0 0 14.9-3.3 23.5 0 8 3 11.3 6.3 11.3 6.3h4.3z" />
            <path d="m111.2 135.3c0 0 13 0.5 17.1 10.2 9.1 21.4-13.8 31.6-13.8 31.6 0 0 18.6 4.9 26.4-2.4 7.8-7.3 14.4-20.9 5.1-34.4-9.3-13.5-24.1-13.5-34.7-4.9z" />
            <path d="m143.8 137.4c0 0 8.1-1.2 15.5 4.3 7.3 5.5 9.1 22.7 2.8 31.8-6.9 10-16.3 11-16.3 11l-4.2-7.1c0 0 12.7-6 14.5-16.5 1.8-10.5-2.5-20.7-12.4-23.6z" />
            <path d="m157 137.1c0 0 15.2 2.4 17.7 16.9 2.5 14.5-3.3 25-8.6 28.9-10.1 7.5-18.3 5-18.3 5 0 0 7 7.2 9.5 8.7 0.8 0.5 28.5-6.2 28-33.1-0.2-10.5-4-26.7-28.2-26.5z" />
            <path d="m187 152.2c0 0 9.1 21.1 2.3 33.3-7.1 12.6-15.9 15.5-21.6 15.1-4.6-0.3-4.4-0.5-4.4-0.5 0 0 13.6 14.4 14.4 19.9 0.8 5.5 0 1.7 2.1-2.3 2.1-4 15.9-11.7 17.5-29.4 1.5-17-1.6-24.5-10.3-36.1z" />
            <circle r="3.3" cy="161.2" cx="90.5" fill="#fff" />
          </g>

          <g id="wing1" style={{ transform: "scaleX(0.5)" }}>
            <path
              d="M35.4 10.7C28 16.7 24.1 31.2 24.1 31.7a106.4 106.4 0 0 1 1.1 0.6c1.1 0.6 2.5 2.4 2.5 2.4l1-0.3 8.2-3.2C41.9 28.8 51.6 21.1 51.6 12.7 51.6 4.8 42.9 4.8 35.4 10.7Z"
              fill="#000"
            />
            <path
              id="inside-wing1"
              fill="#EAEAEA"
              d="m35.9 29.1c-2.9 1.3-5.8 2.4-7.6 3-0.1 0-0.6 0.3-1 0.5-1-1.2-2.1-1.7-2.4-1.8 1.6-3.6 6.7-14 12.1-18.3 2.9-2.3 6.2-3.7 8.7-3.7 1.2 0 2.1 0.3 2.7 0.9 0.7 0.6 1 1.7 1 3.1 0 7.1-8.9 14.3-13.4 16.4z"
            />
          </g>

          <g id="wing2" style={{ transform: "scaleX(0.5)" }}>
            <path
              d="m27.3 1.3c-6.5 4.6-8.3 16.8-7.9 22.3 0.3 4.1 1 7.7 1.3 9.5 0.5-0.1 1 0 1.6 0.1 0.1 0.1 0.3 0.1 0.4 0.1 1.4 0.2 1.6 0.8 1.6 0.9 0.3-0.2 0.5-0.4 0.8-0.7 0 0 9.4-10.8 10.8-20.2C37.3 4 33.5-3.1 27.3 1.3Z"
              fill="#000"
            />
          </g>
        </g>

        <text
          x="675"
          y="390"
          font-family="Georgia, serif"
          font-size="115"
          font-weight="bold"
          fill="#F5C84C"
          opacity="0"
          id="logoLetters"
        >
          EBEE
            <animate
              attributeName="opacity"
              from="0"
              to="1"
              begin="9.1s"
              dur="1.1s"
              fill="freeze"
            />
        </text>

        <defs>
          <radialGradient id="introHoneyGlow">
            <stop offset="0%" stopColor="#F5C84C" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#050505" stopOpacity="0" />
          </radialGradient>
          <filter id="introTrailGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <clipPath id="introBeeBodyClip">
            <ellipse cx="40" cy="35" rx="29" ry="19" />
          </clipPath>
        </defs>

        <circle id="introAmbientGlow" cx="600" cy="300" r="360" fill="url(#introHoneyGlow)" />
        <path
          id="beeTrailPath"
          d={flightPath}
          fill="none"
          stroke="#D99A17"
          strokeWidth="2.5"
          strokeLinecap="round"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="1"
          opacity="0.24"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="1"
            to="0"
            begin="0s"
            dur="1.2s"
            fill="freeze"
          />
        </path>

        <g id="introBee">
          <animateMotion
            id="introBeeMotion"
            path={flightPath}
            begin="0s"
            dur="1.2s"
            calcMode="paced"
            fill="freeze"
          />
          <g transform="translate(16.8 -14.7) scale(-0.42 0.42)">
            <g className="bee-wing">
              <ellipse cx="39" cy="16" rx="20" ry="9" fill="#FFF4CF" stroke="#241B0C" strokeWidth="3" transform="rotate(-24 39 16)" />
            </g>
            <g className="bee-wing bee-wing-front">
              <ellipse cx="56" cy="13" rx="18" ry="8" fill="#FFFFFF" stroke="#241B0C" strokeWidth="3" transform="rotate(18 56 13)" />
            </g>
            <ellipse cx="40" cy="35" rx="29" ry="19" fill="#F5C84C" stroke="#241B0C" strokeWidth="4" />
            <g clipPath="url(#introBeeBodyClip)" fill="none" stroke="#241B0C" strokeWidth="7">
              <path d="M35 15 C27 28 27 42 36 55" />
              <path d="M51 16 C43 28 43 42 52 54" />
            </g>
            <path d="M13 34 1 28 5 41Z" fill="#F5C84C" stroke="#241B0C" strokeWidth="3" />
            <circle cx="71" cy="31" r="14" fill="#F5C84C" stroke="#241B0C" strokeWidth="4" />
            <circle cx="76" cy="28" r="2.3" fill="#241B0C" />
            <path d="M67 18 Q61 7 55 8 M75 17 Q76 6 84 4" fill="none" stroke="#241B0C" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M30 50 25 59 M50 50 54 59" fill="none" stroke="#241B0C" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </g>
      </svg>

    </div>
  );
}
