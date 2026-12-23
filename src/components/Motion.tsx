"use client";

import Image from "next/image";
import { motion, MotionConfig, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

const ease = [0.19, 1, 0.22, 1] as const;

export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function Reveal({ children, delay = 0, y = 34, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1.1, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

type FigureProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  position?: string;
  priority?: boolean;
  parallax?: boolean;
  zoom?: boolean;
};

/** Image that unveils on scroll, with optional gentle parallax. The wrapper needs a size (aspect or height). */
export function Figure({ src, alt, sizes, className = "", position = "50% 50%", priority, parallax, zoom = true }: FigureProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  // Callers may position the frame absolutely; don't override that with `relative`.
  const positioned = /(^|\s)(\w+:)?absolute(\s|$)/.test(className);

  return (
    <motion.div
      ref={ref}
      className={`${positioned ? "" : "relative"} overflow-hidden ${zoom ? "zoom" : ""} ${className}`}
      initial={priority ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
    >
      <motion.div
        className="absolute inset-0 bg-sand"
        variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)" }, show: { clipPath: "inset(0% 0% 0% 0%)" } }}
        transition={{ duration: 1.3, ease: [0.7, 0, 0.15, 1] }}
      >
        <motion.div
          className="absolute inset-0"
          variants={{ hidden: { scale: 1.18 }, show: { scale: 1 } }}
          transition={{ duration: 1.9, ease }}
        >
          <motion.div className={parallax ? "absolute -inset-y-[7%] inset-x-0" : "absolute inset-0"} style={parallax && !reduced ? { y } : undefined}>
            <Image src={src} alt={alt} fill sizes={sizes} quality={88} priority={priority} className="object-cover" style={{ objectPosition: position }} />
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
