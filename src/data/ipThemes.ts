import { ips } from "./products";

// ============================================
// IP-SPECIFIC DESIGN THEMES
// ============================================
// Each IP has a unique visual identity that transforms
// the card on hover to match its game's design system.

export interface IPTheme {
  // Colors
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  gradient: string;

  // Typography
  fontFamily: string;
  fontWeight: number;
  letterSpacing: string;
  textTransform?: "uppercase" | "lowercase" | "capitalize" | "none";

  // Visual Effects
  borderStyle: "solid" | "dashed" | "double" | "none";
  borderWidth: string;
  borderRadius: string;
  glowColor: string;
  glowIntensity: number; // 0-1
  backdropBlur: string;

  // Patterns & Textures
  patternOverlay?: string; // CSS background pattern
  textureOpacity: number;

  // Animation
  hoverScale: number;
  hoverRotate: number; // degrees
  transitionStyle: "smooth" | "snappy" | "bouncy" | "dramatic";

  // Special Effects
  specialEffect?: "particles" | "scanlines" | "noise" | "vignette" | "spotlight" | "none";
}

export const ipThemes: Record<string, IPTheme> = {
  // ============================================
  // SDK PRODUCTS
  // ============================================

  // InCharacter - Theatrical & Warm
  incharacter: {
    primary: "#E8A87C", // Warm amber
    secondary: "#D4796A", // Soft coral
    accent: "#4A4A4A", // Charcoal
    background: "rgba(26, 22, 20, 0.95)", // Warm dark
    text: "#F5E6D3", // Cream
    gradient: "linear-gradient(135deg, #E8A87C 0%, #D4796A 50%, #4A4A4A 100%)",

    fontFamily: "var(--font-playfair), Georgia, serif",
    fontWeight: 600,
    letterSpacing: "0.02em",
    textTransform: "none",

    borderStyle: "double",
    borderWidth: "3px",
    borderRadius: "8px",
    glowColor: "#E8A87C",
    glowIntensity: 0.4,
    backdropBlur: "8px",

    patternOverlay: "radial-gradient(circle at 50% 50%, rgba(232, 168, 124, 0.1) 0%, transparent 50%)",
    textureOpacity: 0.15,

    hoverScale: 1.02,
    hoverRotate: 0,
    transitionStyle: "smooth",
    specialEffect: "none",
  },

  // Proximus - Orbital & Tech
  proximus: {
    primary: "#14555A", // Deep teal
    secondary: "#FF6B5B", // Coral signal
    accent: "#88E5E0", // Light cyan
    background: "rgba(10, 30, 35, 0.95)",
    text: "#E0FFFF",
    gradient: "linear-gradient(135deg, #14555A 0%, #88E5E0 50%, #FF6B5B 100%)",

    fontFamily: "var(--font-space-mono), 'Courier New', monospace",
    fontWeight: 500,
    letterSpacing: "0.05em",
    textTransform: "uppercase",

    borderStyle: "solid",
    borderWidth: "1px",
    borderRadius: "50px", // Pill shape
    glowColor: "#88E5E0",
    glowIntensity: 0.6,
    backdropBlur: "12px",

    patternOverlay: "repeating-radial-gradient(circle at center, transparent 0, transparent 10px, rgba(136, 229, 224, 0.03) 10px, rgba(136, 229, 224, 0.03) 20px)",
    textureOpacity: 0.2,

    hoverScale: 1.03,
    hoverRotate: 0.5,
    transitionStyle: "snappy",
    specialEffect: "none",
  },

  // Paper Beats Rock - Bold & Playful
  "paper-beats-rock": {
    primary: "#FF4444", // Bold red
    secondary: "#4444FF", // Bold blue
    accent: "#FFDD00", // Bright yellow
    background: "rgba(255, 255, 255, 0.95)",
    text: "#1A1A1A",
    gradient: "linear-gradient(135deg, #FF4444 0%, #FFDD00 50%, #4444FF 100%)",

    fontFamily: "var(--font-bangers), 'Comic Sans MS', cursive",
    fontWeight: 400,
    letterSpacing: "0.08em",
    textTransform: "uppercase",

    borderStyle: "solid",
    borderWidth: "4px",
    borderRadius: "0px", // Sharp edges
    glowColor: "#FFDD00",
    glowIntensity: 0.5,
    backdropBlur: "0px",

    patternOverlay: "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.03) 10px, rgba(0,0,0,0.03) 20px)",
    textureOpacity: 0.1,

    hoverScale: 1.05,
    hoverRotate: -2,
    transitionStyle: "bouncy",
    specialEffect: "none",
  },

  // &chill - Cozy & Intimate
  "and-chill": {
    primary: "#9B6B9E", // Soft purple
    secondary: "#FF8B7E", // Warm coral
    accent: "#FFE4B5", // Soft gold
    background: "rgba(25, 20, 35, 0.95)",
    text: "#F5E6F0",
    gradient: "linear-gradient(135deg, #9B6B9E 0%, #FF8B7E 50%, #FFE4B5 100%)",

    fontFamily: "var(--font-quicksand), 'Helvetica Neue', sans-serif",
    fontWeight: 500,
    letterSpacing: "0.01em",
    textTransform: "none",

    borderStyle: "solid",
    borderWidth: "1px",
    borderRadius: "24px",
    glowColor: "#FF8B7E",
    glowIntensity: 0.35,
    backdropBlur: "20px",

    patternOverlay: "radial-gradient(ellipse at 80% 20%, rgba(255, 139, 126, 0.15) 0%, transparent 50%)",
    textureOpacity: 0.2,

    hoverScale: 1.01,
    hoverRotate: 0,
    transitionStyle: "smooth",
    specialEffect: "none",
  },

  // RewarDING! - Achievement & Celebration
  rewarding: {
    primary: "#FFD700", // Gold
    secondary: "#50C878", // Emerald
    accent: "#FFFFFF",
    background: "rgba(15, 25, 20, 0.95)",
    text: "#FFFFFF",
    gradient: "linear-gradient(135deg, #FFD700 0%, #50C878 100%)",

    fontFamily: "var(--font-rubik), 'Arial Black', sans-serif",
    fontWeight: 700,
    letterSpacing: "0.03em",
    textTransform: "uppercase",

    borderStyle: "solid",
    borderWidth: "2px",
    borderRadius: "12px",
    glowColor: "#FFD700",
    glowIntensity: 0.7,
    backdropBlur: "8px",

    patternOverlay: "url(\"data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='10' cy='10' r='1' fill='%23FFD700' fill-opacity='0.1'/%3E%3C/svg%3E\")",
    textureOpacity: 0.3,

    hoverScale: 1.04,
    hoverRotate: 0,
    transitionStyle: "bouncy",
    specialEffect: "none",
  },

  // Space Surfing - Cosmic & Retro-Futuristic
  "space-surfing": {
    primary: "#6B21A8", // Deep purple
    secondary: "#22D3EE", // Cyan
    accent: "#F97316", // Orange
    background: "rgba(5, 5, 20, 0.98)",
    text: "#E0E7FF",
    gradient: "linear-gradient(135deg, #6B21A8 0%, #22D3EE 50%, #F97316 100%)",

    fontFamily: "var(--font-orbitron), 'Eurostile', sans-serif",
    fontWeight: 600,
    letterSpacing: "0.1em",
    textTransform: "uppercase",

    borderStyle: "solid",
    borderWidth: "1px",
    borderRadius: "4px",
    glowColor: "#22D3EE",
    glowIntensity: 0.8,
    backdropBlur: "16px",

    patternOverlay: "radial-gradient(ellipse at 30% 70%, rgba(107, 33, 168, 0.3) 0%, transparent 50%), radial-gradient(ellipse at 70% 30%, rgba(34, 211, 238, 0.2) 0%, transparent 40%)",
    textureOpacity: 0.25,

    hoverScale: 1.03,
    hoverRotate: 0,
    transitionStyle: "snappy",
    specialEffect: "none",
  },

  // ============================================
  // INVESTMENT IPs
  // ============================================

  // Darwin's Ark - Natural & Evolutionary
  "darwins-ark": {
    primary: "#228B22", // Forest green
    secondary: "#8B7355", // Weathered brown
    accent: "#87CEEB", // Sky blue
    background: "rgba(20, 25, 15, 0.95)",
    text: "#E8E4D9",
    gradient: "linear-gradient(135deg, #228B22 0%, #8B7355 50%, #87CEEB 100%)",

    fontFamily: "var(--font-bitter), 'Georgia', serif",
    fontWeight: 500,
    letterSpacing: "0.02em",
    textTransform: "none",

    borderStyle: "solid",
    borderWidth: "2px",
    borderRadius: "4px",
    glowColor: "#228B22",
    glowIntensity: 0.3,
    backdropBlur: "4px",

    patternOverlay: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 Q35 15 30 25 Q25 15 30 5' fill='none' stroke='%23228B22' stroke-opacity='0.1'/%3E%3C/svg%3E\")",
    textureOpacity: 0.15,

    hoverScale: 1.02,
    hoverRotate: 0,
    transitionStyle: "smooth",
    specialEffect: "none",
  },

  // Dignity - Gothic & Elegant
  dignity: {
    primary: "#2D1B4E", // Gothic purple
    secondary: "#8B0000", // Blood red
    accent: "#C0A080", // Antiqued gold
    background: "rgba(15, 10, 20, 0.98)",
    text: "#E8DFD0",
    gradient: "linear-gradient(135deg, #2D1B4E 0%, #8B0000 50%, #C0A080 100%)",

    fontFamily: "var(--font-cinzel), 'Times New Roman', serif",
    fontWeight: 600,
    letterSpacing: "0.15em",
    textTransform: "uppercase",

    borderStyle: "double",
    borderWidth: "4px",
    borderRadius: "2px",
    glowColor: "#8B0000",
    glowIntensity: 0.4,
    backdropBlur: "6px",

    patternOverlay: "linear-gradient(45deg, rgba(192, 160, 128, 0.05) 25%, transparent 25%, transparent 75%, rgba(192, 160, 128, 0.05) 75%)",
    textureOpacity: 0.2,

    hoverScale: 1.01,
    hoverRotate: 0,
    transitionStyle: "dramatic",
    specialEffect: "none",
  },

  // Masquerade Online - Baroque & Mysterious
  "masquerade-online": {
    primary: "#722F37", // Deep crimson
    secondary: "#D4AF37", // Champagne gold
    accent: "#1A1A2E", // Midnight
    background: "rgba(20, 10, 15, 0.98)",
    text: "#F5F0E1",
    gradient: "linear-gradient(135deg, #722F37 0%, #D4AF37 50%, #1A1A2E 100%)",

    fontFamily: "var(--font-cormorant), 'Didot', serif",
    fontWeight: 500,
    letterSpacing: "0.08em",
    textTransform: "none",

    borderStyle: "solid",
    borderWidth: "1px",
    borderRadius: "0px",
    glowColor: "#D4AF37",
    glowIntensity: 0.5,
    backdropBlur: "10px",

    patternOverlay: "repeating-linear-gradient(90deg, rgba(212, 175, 55, 0.03) 0px, rgba(212, 175, 55, 0.03) 1px, transparent 1px, transparent 40px)",
    textureOpacity: 0.25,

    hoverScale: 1.02,
    hoverRotate: 0,
    transitionStyle: "smooth",
    specialEffect: "none",
  },

  // Smash the Police State - Revolutionary & Bold
  "smash-the-police-state": {
    primary: "#1A1A1A", // Pure black
    secondary: "#FF6B00", // Warning orange
    accent: "#FFFFFF", // High contrast white
    background: "rgba(10, 10, 10, 0.98)",
    text: "#FFFFFF",
    gradient: "linear-gradient(135deg, #1A1A1A 0%, #FF6B00 50%, #FFFFFF 100%)",

    fontFamily: "var(--font-anton), 'Impact', sans-serif",
    fontWeight: 400,
    letterSpacing: "0.05em",
    textTransform: "uppercase",

    borderStyle: "solid",
    borderWidth: "3px",
    borderRadius: "0px",
    glowColor: "#FF6B00",
    glowIntensity: 0.6,
    backdropBlur: "0px",

    patternOverlay: "repeating-linear-gradient(45deg, rgba(255, 107, 0, 0.05) 0px, rgba(255, 107, 0, 0.05) 2px, transparent 2px, transparent 8px)",
    textureOpacity: 0.3,

    hoverScale: 1.04,
    hoverRotate: -1,
    transitionStyle: "snappy",
    specialEffect: "none",
  },

  "stuffed-and-stitched": {
    primary: "#C0392B",
    secondary: "#8B4513",
    accent: "#F5E6D3",
    background: "rgba(38, 22, 16, 0.96)",
    text: "#F5E6D3",
    gradient: "linear-gradient(135deg, #C0392B 0%, #8B4513 55%, #F5E6D3 100%)",

    fontFamily: "var(--font-bitter), Georgia, serif",
    fontWeight: 700,
    letterSpacing: "0.01em",
    textTransform: "none",

    borderStyle: "dashed",
    borderWidth: "2px",
    borderRadius: "14px",
    glowColor: "#C0392B",
    glowIntensity: 0.4,
    backdropBlur: "6px",

    patternOverlay: "repeating-linear-gradient(45deg, rgba(245, 230, 211, 0.05) 0 2px, transparent 2px 10px)",
    textureOpacity: 0.25,

    hoverScale: 1.03,
    hoverRotate: 1.5,
    transitionStyle: "bouncy",
    specialEffect: "none",
  },

  "ninth-gate": {
    primary: "#6D28D9",
    secondary: "#2DD4BF",
    accent: "#C4B5FD",
    background: "rgba(12, 6, 26, 0.97)",
    text: "#E9E1FF",
    gradient: "linear-gradient(135deg, #6D28D9 0%, #2DD4BF 55%, #C4B5FD 100%)",

    fontFamily: "var(--font-cinzel), serif",
    fontWeight: 600,
    letterSpacing: "0.12em",
    textTransform: "uppercase",

    borderStyle: "double",
    borderWidth: "4px",
    borderRadius: "2px",
    glowColor: "#7C3AED",
    glowIntensity: 0.7,
    backdropBlur: "10px",

    patternOverlay: "radial-gradient(circle at 50% 100%, rgba(109, 40, 217, 0.25) 0%, transparent 60%)",
    textureOpacity: 0.3,

    hoverScale: 1.02,
    hoverRotate: 0,
    transitionStyle: "dramatic",
    specialEffect: "none",
  },

  "hold-the-signal": {
    primary: "#38BDF8",
    secondary: "#0EA5E9",
    accent: "#E0F2FE",
    background: "rgba(6, 14, 26, 0.97)",
    text: "#E0F2FE",
    gradient: "linear-gradient(135deg, #38BDF8 0%, #0EA5E9 55%, #E0F2FE 100%)",

    fontFamily: "var(--font-orbitron), sans-serif",
    fontWeight: 600,
    letterSpacing: "0.08em",
    textTransform: "uppercase",

    borderStyle: "solid",
    borderWidth: "1px",
    borderRadius: "4px",
    glowColor: "#38BDF8",
    glowIntensity: 0.6,
    backdropBlur: "8px",

    patternOverlay: "repeating-linear-gradient(0deg, rgba(56, 189, 248, 0.04) 0 1px, transparent 1px 22px)",
    textureOpacity: 0.3,

    hoverScale: 1.03,
    hoverRotate: 0,
    transitionStyle: "snappy",
    specialEffect: "none",
  },

  "newer-dark-ages": {
    primary: "#F472B6",
    secondary: "#A78BFA",
    accent: "#FDE68A",
    background: "rgba(10, 8, 14, 0.97)",
    text: "#F5E9F2",
    gradient: "linear-gradient(135deg, #F472B6 0%, #A78BFA 55%, #FDE68A 100%)",

    fontFamily: "var(--font-space-mono), monospace",
    fontWeight: 700,
    letterSpacing: "0.06em",
    textTransform: "uppercase",

    borderStyle: "solid",
    borderWidth: "2px",
    borderRadius: "0px",
    glowColor: "#F472B6",
    glowIntensity: 0.6,
    backdropBlur: "6px",

    patternOverlay: "repeating-linear-gradient(0deg, rgba(244, 114, 182, 0.05) 0 2px, transparent 2px 4px)",
    textureOpacity: 0.3,

    hoverScale: 1.02,
    hoverRotate: -0.5,
    transitionStyle: "snappy",
    specialEffect: "none",
  },

  "fermi-chronicles": {
    primary: "#F59E0B",
    secondary: "#EF4444",
    accent: "#FDE68A",
    background: "rgba(14, 14, 24, 0.97)",
    text: "#FFF4DC",
    gradient: "linear-gradient(135deg, #F59E0B 0%, #EF4444 55%, #FDE68A 100%)",

    fontFamily: "var(--font-playfair), Georgia, serif",
    fontWeight: 600,
    letterSpacing: "0.01em",
    textTransform: "none",

    borderStyle: "solid",
    borderWidth: "1px",
    borderRadius: "12px",
    glowColor: "#F59E0B",
    glowIntensity: 0.45,
    backdropBlur: "8px",

    patternOverlay: "linear-gradient(135deg, rgba(245, 158, 11, 0.10) 0%, transparent 55%)",
    textureOpacity: 0.3,

    hoverScale: 1.02,
    hoverRotate: 0,
    transitionStyle: "smooth",
    specialEffect: "none",
  },

  "rift-pirates": {
    primary: "#A855F7",
    secondary: "#22D3EE",
    accent: "#F472B6",
    background: "rgba(14, 8, 30, 0.97)",
    text: "#F1E8FF",
    gradient: "linear-gradient(135deg, #A855F7 0%, #22D3EE 55%, #F472B6 100%)",

    fontFamily: "var(--font-orbitron), sans-serif",
    fontWeight: 700,
    letterSpacing: "0.1em",
    textTransform: "uppercase",

    borderStyle: "solid",
    borderWidth: "2px",
    borderRadius: "6px",
    glowColor: "#A855F7",
    glowIntensity: 0.8,
    backdropBlur: "8px",

    patternOverlay: "linear-gradient(0deg, rgba(168, 85, 247, 0.18) 0%, transparent 40%)",
    textureOpacity: 0.3,

    hoverScale: 1.04,
    hoverRotate: -0.6,
    transitionStyle: "snappy",
    specialEffect: "none",
  },

  "space-fox": {
    primary: "#22D3EE",
    secondary: "#F43F5E",
    accent: "#FDE047",
    background: "rgba(5, 8, 28, 0.97)",
    text: "#CFFAFE",
    gradient: "linear-gradient(135deg, #22D3EE 0%, #F43F5E 55%, #FDE047 100%)",

    fontFamily: "'Courier New', monospace",
    fontWeight: 700,
    letterSpacing: "0.12em",
    textTransform: "uppercase",

    borderStyle: "solid",
    borderWidth: "2px",
    borderRadius: "2px",
    glowColor: "#22D3EE",
    glowIntensity: 0.9,
    backdropBlur: "4px",

    patternOverlay: "radial-gradient(circle at 20% 20%, rgba(34, 211, 238, 0.12) 0%, transparent 45%)",
    textureOpacity: 0.3,

    hoverScale: 1.04,
    hoverRotate: 0,
    transitionStyle: "snappy",
    specialEffect: "none",
  },

  "summoners-workshop": {
    primary: "#FACC15",
    secondary: "#EF4444",
    accent: "#0EA5E9",
    background: "rgba(255, 255, 255, 0.97)",
    text: "#111111",
    gradient: "linear-gradient(135deg, #FACC15 0%, #EF4444 55%, #0EA5E9 100%)",

    fontFamily: "var(--font-bangers), 'Comic Sans MS', cursive",
    fontWeight: 400,
    letterSpacing: "0.04em",
    textTransform: "uppercase",

    borderStyle: "solid",
    borderWidth: "4px",
    borderRadius: "4px",
    glowColor: "#FACC15",
    glowIntensity: 0.5,
    backdropBlur: "0px",

    patternOverlay: "radial-gradient(circle, rgba(0, 0, 0, 0.12) 1.2px, transparent 1.4px)",
    textureOpacity: 0.5,

    hoverScale: 1.03,
    hoverRotate: 1,
    transitionStyle: "bouncy",
    specialEffect: "none",
  },

  "hack-or-nah": {
    primary: "#DC2626",
    secondary: "#111111",
    accent: "#F5F0E6",
    background: "rgba(245, 240, 230, 0.97)",
    text: "#141414",
    gradient: "linear-gradient(135deg, #DC2626 0%, #111111 55%, #F5F0E6 100%)",

    fontFamily: "var(--font-anton), Impact, sans-serif",
    fontWeight: 400,
    letterSpacing: "0.03em",
    textTransform: "uppercase",

    borderStyle: "solid",
    borderWidth: "3px",
    borderRadius: "10px",
    glowColor: "#DC2626",
    glowIntensity: 0.35,
    backdropBlur: "0px",

    patternOverlay: "linear-gradient(0deg, rgba(20, 20, 20, 0.05) 0 100%)",
    textureOpacity: 0.2,

    hoverScale: 1.03,
    hoverRotate: 1.2,
    transitionStyle: "bouncy",
    specialEffect: "none",
  },

  "gurth-trilogy": {
    primary: "#6366F1",
    secondary: "#38BDF8",
    accent: "#C7D2FE",
    background: "rgba(8, 10, 26, 0.97)",
    text: "#E0E7FF",
    gradient: "linear-gradient(135deg, #6366F1 0%, #38BDF8 55%, #C7D2FE 100%)",

    fontFamily: "var(--font-cormorant), Georgia, serif",
    fontWeight: 700,
    letterSpacing: "0.03em",
    textTransform: "none",

    borderStyle: "solid",
    borderWidth: "1px",
    borderRadius: "6px",
    glowColor: "#6366F1",
    glowIntensity: 0.55,
    backdropBlur: "10px",

    patternOverlay: "linear-gradient(180deg, rgba(99, 102, 241, 0.14) 0%, transparent 50%)",
    textureOpacity: 0.3,

    hoverScale: 1.02,
    hoverRotate: 0,
    transitionStyle: "dramatic",
    specialEffect: "none",
  },

  "plotbound": {
    primary: "#D4A25A",
    secondary: "#F5E6D3",
    accent: "#B45309",
    background: "rgba(26, 18, 12, 0.97)",
    text: "#F5E6D3",
    gradient: "linear-gradient(135deg, #D4A25A 0%, #F5E6D3 55%, #B45309 100%)",

    fontFamily: "var(--font-bitter), Georgia, serif",
    fontWeight: 600,
    letterSpacing: "0.02em",
    textTransform: "none",

    borderStyle: "dashed",
    borderWidth: "1px",
    borderRadius: "10px",
    glowColor: "#D4A25A",
    glowIntensity: 0.4,
    backdropBlur: "6px",

    patternOverlay: "repeating-linear-gradient(0deg, rgba(212, 162, 90, 0.07) 0 1px, transparent 1px 26px)",
    textureOpacity: 0.3,

    hoverScale: 1.02,
    hoverRotate: 0,
    transitionStyle: "smooth",
    specialEffect: "none",
  },
};

// Get theme by IP ID
// Lab projects get a theme generated from their accent color.
const makeLabTheme = (color: string): IPTheme => ({
  ...ipThemes.incharacter,
  primary: color,
  secondary: color,
  accent: color,
  background: "rgba(12, 12, 16, 0.96)",
  text: "#F3F4F6",
  gradient: `linear-gradient(135deg, ${color} 0%, ${color}99 100%)`,
  fontFamily: "inherit",
  glowColor: color,
  patternOverlay: undefined,
  specialEffect: "none",
});

export const getIPTheme = (id: string): IPTheme => {
  if (ipThemes[id]) return ipThemes[id];
  const lab = ips.find((ip) => ip.id === id && ip.category === "lab");
  if (lab) return makeLabTheme(lab.color);
  return ipThemes.incharacter; // Default fallback
};

// Get transition timing based on style - returns array format for Framer Motion
export const getTransitionTiming = (style: IPTheme["transitionStyle"]): [number, number, number, number] => {
  switch (style) {
    case "smooth":
      return [0.4, 0, 0.2, 1];
    case "snappy":
      return [0.2, 0, 0, 1];
    case "bouncy":
      return [0.34, 1.56, 0.64, 1];
    case "dramatic":
      return [0.7, 0, 0.3, 1];
    default:
      return [0.4, 0, 0.2, 1];
  }
};
