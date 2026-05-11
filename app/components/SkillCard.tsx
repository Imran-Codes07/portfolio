"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";

const SPRING_CONFIG = { stiffness: 200, damping: 25 };

export default function SkillCard({
  index = 0,
  className = "",
  children,
}: {
  index?: number;
  className?: string;
  children: ReactNode;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, SPRING_CONFIG);
  const springRotateY = useSpring(rotateY, SPRING_CONFIG);

  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);
  const spotlightLeft = useTransform(mouseX, (v) => v - 100);
  const spotlightTop = useTransform(mouseY, (v) => v - 100);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = (x - rect.width / 2) / (rect.width / 2);
    const ny = (y - rect.height / 2) / (rect.height / 2);
    rotateY.set(nx * 8);
    rotateX.set(-ny * 8);
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    mouseX.set(-500);
    mouseY.set(-500);
  };

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.08 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transformPerspective: 1200,
          rotateX: springRotateX,
          rotateY: springRotateY,
          transformStyle: "preserve-3d",
        }}
        className="glass group relative h-full cursor-default overflow-hidden rounded-3xl p-6"
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute h-[200px] w-[200px] rounded-full bg-accent"
          style={{
            left: spotlightLeft,
            top: spotlightTop,
            filter: "blur(60px)",
            opacity: 0.15,
          }}
        />
        <div
          style={{ transform: "translateZ(20px)" }}
          className="relative flex h-full flex-col"
        >
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}
