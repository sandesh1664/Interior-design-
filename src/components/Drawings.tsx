"use client";

import { motion } from "framer-motion";
import type { SVGProps } from "react";

const draw = { hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1 } };
const P = ({ d, w = 1, delay = 0 }: { d: string; w?: number; delay?: number }) => (
  <motion.path d={d} strokeWidth={w} vectorEffect="non-scaling-stroke" variants={draw} transition={{ duration: 2.2, delay, ease: [0.7, 0, 0.2, 1] }} />
);

function Sheet({ children, label, ...props }: SVGProps<SVGSVGElement> & { label: string }) {
  return (
    <motion.svg viewBox="0 0 600 440" fill="none" stroke="currentColor" role="img" aria-label={label} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className={props.className}>
      {children}
    </motion.svg>
  );
}

const T = ({ x, y, children }: { x: number; y: number; children: string }) => (
  <text x={x} y={y} textAnchor="middle" fill="currentColor" stroke="none" fontSize="9" letterSpacing="3" style={{ fontFamily: "var(--font-sans)" }}>{children}</text>
);

/** Original illustrative plan: a villa ground floor around a court. */
export function FloorPlan({ className }: { className?: string }) {
  return (
    <Sheet className={className} label="Illustrative floor plan showing majlis, living, dining, kitchen and courtyard">
      <P w={3} d="M60 60H540V380H330M270 380H60V60" />
      <P w={2} d="M220 60V150M220 195V250H60M360 60V200H540M360 200V240M360 290V380M220 250V310M220 355V380" delay={0.4} />
      <P d="M270 380a60 60 0 0 1 60-60v60M220 150a45 45 0 0 0 45 45h-45M360 240a50 50 0 0 0-50 50h50" delay={0.9} />
      {/* majlis seating */}
      <P d="M75 75H205V230H75V215H190V90H90V215M112 120h56v60h-56z" delay={1} />
      {/* living */}
      <P d="M400 80h110v34H400zM510 114v55h-32v-55M420 135h40v24h-40z" delay={1.2} />
      {/* dining */}
      <P d="M420 260h70v80h-70zM402 270h12v14h-12zM402 293h12v14h-12zM402 316h12v14h-12zM496 270h12v14h-12zM496 293h12v14h-12zM496 316h12v14h-12z" delay={1.4} />
      {/* kitchen */}
      <P d="M75 265h24v100h90v-24M125 285h60v26h-60z" delay={1.5} />
      {/* court */}
      <P d="M250 90h80v110h-80zM262 102h56v60h-56zM290 181m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0" delay={1.6} />
      {/* dimensions */}
      <g opacity="0.55"><P d="M60 32H540M60 25v14M220 25v14M360 25v14M540 25v14M572 60V380M565 60h14M565 200h14M565 380h14" delay={1.8} /></g>
      <T x={140} y={152}>MAJLIS</T><T x={450} y={185}>LIVING</T><T x={455} y={360}>DINING</T><T x={145} y={335}>KITCHEN</T><T x={290} y={220}>COURT</T><T x={300} y={405}>ENTRY</T>
    </Sheet>
  );
}

