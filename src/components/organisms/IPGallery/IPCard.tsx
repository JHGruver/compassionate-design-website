"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { IP } from "@/data/products";
import { IPHoverFx } from "./IPHoverFx";
import { getIPTheme, getTransitionTiming, IPTheme } from "@/data/ipThemes";

interface IPCardProps {
  ip: IP;
  onClick: () => void;
}

// Pre-generated stable random values for particle effects
const PARTICLE_POSITIONS = [15, 42, 68, 25, 83, 51]; // x positions (%)
const PARTICLE_DURATIONS = [2.3, 3.1, 2.7, 3.8, 2.5, 3.4]; // duration offsets
const PARTICLE_DELAYS = [0.2, 1.1, 0.7, 1.8, 0.4, 1.5]; // animation delays

// Special effect overlays
const SpecialEffects = ({ effect, isHovered, theme }: { effect?: string; isHovered: boolean; theme: IPTheme }) => {
  if (!effect || effect === "none" || !isHovered) return null;

  switch (effect) {
    case "scanlines":
      return (
        <motion.div
          className="absolute inset-0 pointer-events-none z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          exit={{ opacity: 0 }}
          style={{
            background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)",
          }}
        />
      );
    case "noise":
      return (
        <motion.div
          className="absolute inset-0 pointer-events-none z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.08 }}
          exit={{ opacity: 0 }}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
      );
    case "vignette":
      return (
        <motion.div
          className="absolute inset-0 pointer-events-none z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          style={{
            background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)",
          }}
        />
      );
    case "spotlight":
      return (
        <motion.div
          className="absolute inset-0 pointer-events-none z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          exit={{ opacity: 0 }}
          style={{
            background: `radial-gradient(circle at 30% 20%, ${theme.glowColor}40 0%, transparent 50%)`,
          }}
        />
      );
    case "particles":
      return (
        <motion.div
          className="absolute inset-0 pointer-events-none z-20 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full"
              style={{ backgroundColor: theme.glowColor }}
              initial={{
                x: PARTICLE_POSITIONS[i] + "%",
                y: "100%",
                opacity: 0
              }}
              animate={{
                y: "-20%",
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: PARTICLE_DURATIONS[i],
                repeat: Infinity,
                delay: PARTICLE_DELAYS[i],
                ease: "linear",
              }}
            />
          ))}
        </motion.div>
      );
    default:
      return null;
  }
};

export function IPCard({ ip, onClick }: IPCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const theme = useMemo(() => getIPTheme(ip.id), [ip.id]);
  const transitionTiming = useMemo(() => getTransitionTiming(theme.transitionStyle), [theme.transitionStyle]);

  // Status display config
  const statusConfig: Record<string, { label: string; color: string }> = {
    available: { label: "Available", color: "#00F5FF" },
    beta: { label: "Beta", color: "#A855F7" },
    alpha: { label: "Alpha", color: "#10B981" },
    "seeking-investment": { label: "Seeking Investment", color: "#FF006E" },
    "in-development": { label: "In Development", color: "#38BDF8" },
    concept: { label: "Concept", color: "#F59E0B" },
  };

  const status = statusConfig[ip.status] || statusConfig.concept;

  // Calculate dynamic styles based on hover state
  const cardStyles = useMemo(() => {
    if (!isHovered) {
      return {
        background: "var(--neo-surface)",
        border: "1px solid rgba(255, 255, 255, 0.03)",
        borderRadius: "14px",
        boxShadow: "var(--neo-raised-sm)",
      };
    }
    return {
      background: theme.background,
      border: `1px ${theme.borderStyle} ${theme.primary}`,
      borderRadius: theme.borderRadius,
      boxShadow: `0 12px 36px ${theme.glowColor}${Math.round(theme.glowIntensity * 60).toString(16).padStart(2, "0")}`,
    };
  }, [isHovered, theme]);

  return (
    <motion.article
      className="group relative overflow-hidden cursor-pointer h-full"
      style={cardStyles}
      onPointerEnter={(e) => e.pointerType === "mouse" && setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      onClick={onClick}
      animate={{
        scale: isHovered ? Math.min(theme.hoverScale, 1.04) : 1,
        rotate: isHovered ? theme.hoverRotate / 2 : 0,
      }}
      transition={{ duration: 0.35, ease: transitionTiming }}
    >
      {/* Pattern overlay */}
      <AnimatePresence>
        {isHovered && theme.patternOverlay && (
          <motion.div
            className="absolute inset-0 pointer-events-none z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: theme.textureOpacity }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ background: theme.patternOverlay }}
          />
        )}
      </AnimatePresence>

      {/* Special effects */}
      <AnimatePresence>
        <SpecialEffects effect={theme.specialEffect} isHovered={isHovered} theme={theme} />
      </AnimatePresence>

      {/* Bespoke hover effect for this IP */}
      <IPHoverFx id={ip.id} isHovered={isHovered} />

      {/* Image */}
      <div className="relative h-28 overflow-hidden">
        <Image
          src={ip.image}
          alt={ip.title}
          fill
          className="object-cover transition-transform duration-500"
          style={{ transform: isHovered ? "scale(1.08)" : "scale(1)" }}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, var(--neo-surface) 0%, transparent 70%)" }}
        />
      </div>

      {/* Text */}
      <div className="relative z-10 px-3.5 pb-3.5 pt-2.5">
        <h3
          className="text-sm font-semibold leading-tight truncate transition-colors duration-300"
          style={{
            color: isHovered ? theme.text : "rgb(245, 245, 245)",
            fontFamily: isHovered ? theme.fontFamily : "inherit",
          }}
        >
          {ip.title}
        </h3>
        <p
          className="text-xs mt-0.5 line-clamp-1 transition-colors duration-300"
          style={{ color: isHovered ? `${theme.text}CC` : "rgb(150, 150, 160)" }}
        >
          {ip.tagline}
        </p>
        <div className="flex items-center gap-1.5 mt-2 text-[10px] uppercase tracking-wider" style={{ color: status.color }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: status.color }} />
          {status.label}
        </div>
      </div>
    </motion.article>
  );
}
