"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useTranslations } from "next-intl";

// The central Mediterranean in a 480 x 660 box: 88 units per degree of latitude,
// from 39.6°N at the top, and 72.5 per degree of longitude from 10.7°E.
const LAND = [
  "M133.4 168.9Q125.4 158.4 136.3 141.7Q147.2 125.0 167.8 123.2Q188.5 121.4 204.8 131.1Q221.2 140.8 248.3 138.6Q275.5 136.4 297.3 132.9Q319.1 129.4 339.0 123.2Q358.9 117.0 346.2 135.5Q333.6 154.0 325.6 169.4Q317.6 184.8 323.8 198.0Q329.9 211.2 331.8 218.7Q333.6 226.2 326.4 242.0Q319.1 257.8 297.3 253.0Q275.5 248.2 257.4 234.1Q239.3 220.0 217.6 213.4Q195.8 206.8 181.3 196.7Q166.8 186.6 154.1 183.1Q141.4 179.5 133.4 168.9Z",
  "M409.7 -52.8Q369.8 -35.2 375.2 -13.2Q380.7 8.8 389.8 37.4Q398.8 66.0 386.1 77.0Q373.4 88.0 368.0 105.6Q362.6 123.2 361.9 134.2Q361.1 145.2 374.5 146.1Q387.9 147.0 406.0 128.5Q424.2 110.0 426.0 92.4Q427.8 74.8 446.0 63.8Q464.1 52.8 465.9 35.2Q467.7 17.6 447.8 4.4Q427.8 -8.8 438.7 -39.6Q449.6 -70.4 409.7 -52.8Z",
  "M-87.0 202.4Q-50.8 202.4 -41.7 206.8Q-32.6 211.2 -29.0 226.6Q-25.4 242.0 -9.0 232.3Q7.3 222.6 16.3 223.5Q25.4 224.4 9.0 250.8Q-7.3 277.2 -10.9 283.8Q-14.5 290.4 -9.1 312.4Q-3.6 334.4 10.9 347.6Q25.4 360.8 27.2 374.0Q29.0 387.2 16.3 409.2Q3.6 431.2 -12.7 448.8Q-29.0 466.4 -38.0 484.0Q-47.1 501.6 -23.6 510.4Q0.0 519.2 14.5 523.6Q29.0 528.0 30.8 545.6Q32.6 563.2 49.0 567.6Q65.3 572.0 83.4 580.8Q101.5 589.6 123.2 594.0Q145.0 598.4 162.8 594.0Q180.6 589.6 206.3 596.2Q232.0 602.8 246.5 609.4Q261.0 616.0 275.5 622.6Q290.0 629.2 308.1 633.6Q326.3 638.0 333.6 657.8Q340.8 677.6 344.5 699.6Q348.1 721.6 112.4 721.6Q-123.3 721.6 -123.3 462.0Q-123.3 202.4 -87.0 202.4Z",
  "M264.6 324.3Q262.5 318.6 267.2 319.5Q271.9 320.3 276.2 324.7Q280.6 329.1 278.8 331.8Q277.0 334.4 271.9 332.2Q266.8 330.0 264.6 324.3Z",
  "M252.7 312.4Q252.3 310.6 256.6 311.5Q261.0 312.4 259.9 313.7Q258.9 315.0 256.0 314.6Q253.1 314.2 252.7 312.4Z",
];
const PARALLELS = [{ y: 52.8, label: "" }, { y: 228.8, label: "37°" }, { y: 404.8, label: "35°" }, { y: 580.8, label: "33°" }];
const MERIDIANS = [{ x: 166.8, label: "13°" }, { x: 311.8, label: "15°" }];

// Shown over the sea in dark mode only.
const STARS = [
  [60, 60], [102, 30], [84, 300], [140, 372], [52, 410], [118, 470], [222, 408], [330, 372], [398, 340],
  [446, 262], [352, 452], [430, 420], [300, 560], [366, 520], [456, 500], [440, 190], [204, 300], [96, 240],
] as const;

// Tripoli to St Julian's, as one cubic curve so the boat can follow it.
const ROUTE = [[180.6, 586], [310, 520], [175, 420], [274.8, 327]] as const;
const ROUTE_D = `M${ROUTE[0]} C${ROUTE[1]} ${ROUTE[2]} ${ROUTE[3]}`;
const routeAt = (t: number, axis: 0 | 1) => {
  const u = 1 - t;
  return (
    u ** 3 * ROUTE[0][axis] + 3 * u * u * t * ROUTE[1][axis] + 3 * u * t * t * ROUTE[2][axis] + t ** 3 * ROUTE[3][axis]
  );
};
// The boat drops anchor just short of the island.
const ANCHORAGE = 0.8;

const LABEL = "fill-foreground font-heading text-[17px] font-semibold";

export default function JourneyMap() {
  const t = useTranslations("Hero");
  const reduced = useReducedMotion();
  const progress = useMotionValue(0);
  const boatX = useTransform(progress, (v) => routeAt(v * ANCHORAGE, 0));
  const boatY = useTransform(progress, (v) => routeAt(v * ANCHORAGE, 1));

  useEffect(() => {
    const controls = animate(progress, 1, {
      duration: reduced ? 0 : 3.2,
      delay: reduced ? 0 : 0.5,
      ease: [0.45, 0, 0.2, 1],
    });
    return () => controls.stop();
  }, [progress, reduced]);

  return (
    <div className="relative aspect-[480/660] overflow-hidden rounded-2xl border border-coast/50 bg-sea">
      <svg viewBox="0 0 480 660" direction="ltr" aria-hidden="true" className="absolute inset-0 size-full">
        <g className="stroke-coast/25" strokeWidth="1">
          {PARALLELS.map(({ y }) => <path key={y} d={`M0 ${y}H480`} />)}
          {MERIDIANS.map(({ x }) => <path key={x} d={`M${x} 0V660`} />)}
        </g>

        <g className="hidden fill-foreground/70 dark:block">
          {STARS.map(([x, y], i) => <circle key={`${x}-${y}`} cx={x} cy={y} r={i % 3 === 0 ? 1.7 : 1} />)}
        </g>

        {/* Wide faint strokes under the land read as the shallows on old charts. */}
        {[26, 13].map((width) => (
          <g key={width} className="fill-none stroke-coast/12" strokeWidth={width} strokeLinejoin="round">
            {LAND.map((d) => <path key={d} d={d} />)}
          </g>
        ))}
        <g className="fill-land stroke-coast" strokeWidth="1.25">
          {LAND.map((d) => <path key={d} d={d} />)}
        </g>

        <g className="fill-muted-foreground text-[12px]">
          {PARALLELS.map(({ y, label }) => <text key={y} x="472" y={y - 5} textAnchor="end">{label}</text>)}
          {MERIDIANS.map(({ x, label }) => <text key={x} x={x + 5} y="650">{label}</text>)}
        </g>
        <text x="385" y="452" textAnchor="middle" className="fill-coast font-heading text-[15px] italic rtl:not-italic">
          {t("map.sea")}
        </text>

        <mask id="route-drawn" maskUnits="userSpaceOnUse" x="0" y="0" width="480" height="660">
          <motion.path d={ROUTE_D} fill="none" stroke="white" strokeWidth="14" style={{ pathLength: progress }} />
        </mask>
        <path
          d={ROUTE_D}
          mask="url(#route-drawn)"
          className="fill-none stroke-route"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="0.1 10"
        />

        <circle cx="180.6" cy="590.5" r="7" className="fill-route stroke-land" strokeWidth="3" />
        <text x="164" y="622" textAnchor="middle" className={LABEL}>{t("map.tripoli")}</text>
        <text x="294" y="337" className={LABEL}>{t("map.malta")}</text>
        <text x="180" y="494" textAnchor="middle" className="fill-route text-[15px] font-semibold rtl:[direction:rtl]">{t("map.distance")}</text>

        <g transform="translate(412 590)">
          <motion.g
            initial={{ rotate: -140 }}
            animate={{ rotate: 0 }}
            transition={{ type: "spring", stiffness: 18, damping: 4, delay: 0.4 }}
          >
            <circle r="31" className="fill-none stroke-coast/60" strokeWidth="1" />
            <path d="M0 -27L6 0H-6Z" className="fill-route" />
            <path d="M0 27L6 0H-6ZM27 0L0 5L-27 0L0 -5Z" className="fill-coast" />
          </motion.g>
          <text y="-38" textAnchor="middle" className="fill-foreground text-[13px] font-semibold">{t("map.north")}</text>
        </g>

        <motion.g style={{ x: boatX, y: boatY }}>
          <motion.g
            animate={{ rotate: [-4, 4, -4] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M-15 1H15L9 9H-9Z" className="fill-foreground" />
            <path d="M-1 -2V-27L-13 -2Z" className="fill-card stroke-foreground" strokeWidth="1.25" strokeLinejoin="round" />
            <path d="M2 -2V-22L12 -2Z" className="fill-route" />
          </motion.g>
        </motion.g>

        {/* Point of the portrait pin. */}
        <path d="M244 286L274.8 324L306 286Z" className="fill-card" />
      </svg>

      <motion.div
        initial={{ scale: 0.92 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
        className="absolute top-[3.8%] left-[28%] aspect-square w-[58.4%] origin-bottom overflow-hidden rounded-full border-[6px] border-card shadow-lg"
      >
        <Image
          src="/portrait.jpg"
          alt={t("portraitAlt")}
          width={613}
          height={766}
          sizes="280px"
          preload
          className="size-full object-cover object-[50%_30%]"
        />
      </motion.div>
    </div>
  );
}
