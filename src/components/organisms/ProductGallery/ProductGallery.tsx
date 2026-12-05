"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, PanInfo } from "framer-motion";
import type { GalleryImage } from "@/data/products";
import type { IPTheme } from "@/data/ipThemes";
import { EASE_OUT, EASE_SOFT, SPRING } from "@/lib/motion";

interface ProductGalleryProps {
  images: GalleryImage[];
  title: string;
  theme: IPTheme;
}

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 60, scale: 0.98 }),
  center: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.55, ease: EASE_OUT } },
  exit: (dir: number) => ({ opacity: 0, x: dir * -60, scale: 0.98, transition: { duration: 0.3, ease: EASE_SOFT } }),
};

function Frame({ image, title, priority }: { image: GalleryImage; title: string; priority?: boolean }) {
  const img = (
    <Image
      src={image.src}
      alt={`${title}: ${image.caption}`}
      fill
      sizes="(max-width: 768px) 100vw, 896px"
      className="object-cover"
      priority={priority}
      draggable={false}
    />
  );

  if (image.kind === "screen") {
    return (
      <div className="w-full h-full flex flex-col rounded-xl overflow-hidden" style={{ background: "#0c0c12" }}>
        <div className="flex items-center gap-1.5 px-3 py-2 shrink-0" style={{ background: "#16161f" }}>
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="relative flex-1">{img}</div>
      </div>
    );
  }
  return <div className="relative w-full h-full rounded-xl overflow-hidden">{img}</div>;
}

export function ProductGallery({ images, title, theme }: ProductGalleryProps) {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const [lightbox, setLightbox] = useState(false);
  const count = images.length;

  const go = useCallback(
    (next: number, direction?: number) => {
      const n = (next + count) % count;
      setState(([cur]) => [n, direction ?? (n > cur ? 1 : -1)]);
    },
    [count]
  );

  // Keyboard: arrows to navigate, Escape to close lightbox
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(index + 1, 1);
      if (e.key === "ArrowLeft") go(index - 1, -1);
      if (e.key === "Escape") setLightbox(false);
    };
    if (lightbox) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = prev;
        window.removeEventListener("keydown", onKey);
      };
    }
  }, [lightbox, index, go]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -50 || info.velocity.x < -400) go(index + 1, 1);
    else if (info.offset.x > 50 || info.velocity.x > 400) go(index - 1, -1);
  };

  if (!count) return null;
  const current = images[index];

  return (
    <div>
      {/* Stage */}
      <div
        className="relative rounded-2xl p-2 sm:p-3"
        style={{ background: "var(--neo-surface)", boxShadow: "var(--neo-raised-lg)", border: "1px solid rgba(255,255,255,0.03)" }}
      >
        <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-xl" style={{ background: "#0c0c12", boxShadow: "var(--neo-inset)" }}>
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.div
              key={index}
              custom={dir}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              drag={count > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={onDragEnd}
              onClick={() => setLightbox(true)}
              className="absolute inset-0 cursor-zoom-in p-1.5 sm:p-2 touch-pan-y"
            >
              <Frame image={current} title={title} priority={index === 0} />
            </motion.div>
          </AnimatePresence>

          {count > 1 && (
            <>
              <button
                aria-label="Previous image"
                onClick={() => go(index - 1, -1)}
                className="neo-pill hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 items-center justify-center z-10 text-foreground"
              >
                ‹
              </button>
              <button
                aria-label="Next image"
                onClick={() => go(index + 1, 1)}
                className="neo-pill hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 items-center justify-center z-10 text-foreground"
              >
                ›
              </button>
            </>
          )}
        </div>

        {/* Caption */}
        <div className="flex items-center justify-between gap-3 px-2 pt-3 pb-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={index}
              className="text-sm sm:text-base"
              style={{ color: `${theme.text}CC` }}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE_OUT } }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
            >
              {current.caption}
            </motion.p>
          </AnimatePresence>
          <span className="text-xs font-mono shrink-0" style={{ color: `${theme.text}77` }}>
            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Thumbnails */}
      {count > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-mandatory" data-lenis-prevent>
          {images.map((img, i) => (
            <motion.button
              key={img.src}
              aria-label={`Show image ${i + 1}: ${img.caption}`}
              aria-current={i === index}
              onClick={() => go(i)}
              whileTap={{ scale: 0.95 }}
              transition={SPRING.press}
              className="relative shrink-0 snap-start w-24 h-16 sm:w-28 sm:h-[72px] rounded-lg overflow-hidden"
              style={{
                boxShadow: i === index ? `var(--neo-inset), 0 0 0 2px ${theme.primary}` : "var(--neo-raised-sm)",
                opacity: i === index ? 1 : 0.65,
                transition: "opacity .3s ease, box-shadow .3s ease",
              }}
            >
              <Image src={img.src} alt="" fill sizes="112px" className="object-cover" />
            </motion.button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[120] flex flex-col items-center justify-center p-3 sm:p-8"
            style={{ background: "rgba(8,8,12,0.94)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.3, ease: EASE_SOFT } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            onClick={() => setLightbox(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${title} image viewer`}
          >
            <button
              aria-label="Close"
              className="neo-pill absolute top-[max(env(safe-area-inset-top),1rem)] right-4 w-11 h-11 flex items-center justify-center text-foreground z-10"
              onClick={() => setLightbox(false)}
            >
              ✕
            </button>
            <motion.div
              className="relative w-full max-w-6xl aspect-[4/3] sm:aspect-[16/10] max-h-[80vh]"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, transition: SPRING.soft }}
              exit={{ scale: 0.97, opacity: 0, transition: { duration: 0.2 } }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={current.src} alt={`${title}: ${current.caption}`} fill sizes="100vw" className="object-contain" />
            </motion.div>
            <p className="mt-4 text-center text-sm sm:text-base text-foreground-muted max-w-2xl" onClick={(e) => e.stopPropagation()}>
              {current.caption}
            </p>
            {count > 1 && (
              <div className="mt-4 flex gap-4" onClick={(e) => e.stopPropagation()}>
                <button className="neo-pill px-6 py-3 text-foreground" onClick={() => go(index - 1, -1)}>Previous</button>
                <button className="neo-pill px-6 py-3 text-foreground" onClick={() => go(index + 1, 1)}>Next</button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ProductGallery;
