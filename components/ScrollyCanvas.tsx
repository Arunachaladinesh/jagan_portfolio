"use client";

import { useEffect, useRef, useState } from "react";
import {
  useScroll,
  useTransform,
  motion,
  AnimatePresence,
} from "framer-motion";

const FRAME_COUNT = 75;

// Generate frame URLs based on actual file naming pattern
const frameUrls = Array.from({ length: FRAME_COUNT }, (_, i) => {
  const frameNum = i.toString().padStart(2, "0");
  const posInGroup = i % 3;
  const delay = posInGroup === 1 ? "0.066s" : "0.067s";
  return `/sequence/frame_${frameNum}_delay-${delay}.webp`;
});

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(
    scrollYProgress,
    [0, 1],
    [0, FRAME_COUNT - 1],
  );

  // Preload all images
  useEffect(() => {
    let loadedCount = 0;

    const loadImage = (url: string): Promise<HTMLImageElement> => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          loadedCount++;
          setLoadProgress(Math.round((loadedCount / FRAME_COUNT) * 100));
          resolve(img);
        };
        img.onerror = reject;
        img.src = url;
      });
    };

    Promise.all(frameUrls.map(loadImage))
      .then((imgs) => {
        setImages(imgs);
        setTimeout(() => setIsLoading(false), 500); // Small delay for smooth transition
      })
      .catch((err) => {
        console.error("Failed to load images:", err);
      });
  }, []);

  // Draw current frame to canvas with cover scaling
  useEffect(() => {
    if (images.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const handleResize = () => {
      // Use device pixel ratio for sharp rendering on Retina displays
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const unsubscribe = frameIndex.on("change", (value) => {
      const index = Math.min(Math.round(value), images.length - 1);
      const img = images[index];

      if (!img) return;

      // Clear with DPR-scaled dimensions
      ctx.fillStyle = "#0a0a0a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Use viewport dimensions for drawing (canvas context is already scaled)
      const viewWidth = window.innerWidth;
      const viewHeight = window.innerHeight;
      const imgRatio = img.width / img.height;
      const canvasRatio = viewWidth / viewHeight;

      let drawWidth: number;
      let drawHeight: number;
      let offsetX: number;
      let offsetY: number;

      if (canvasRatio > imgRatio) {
        drawWidth = viewWidth;
        drawHeight = viewWidth / imgRatio;
        offsetX = 0;
        offsetY = (viewHeight - drawHeight) / 2;
      } else {
        drawHeight = viewHeight;
        drawWidth = viewHeight * imgRatio;
        offsetX = (viewWidth - drawWidth) / 2;
        offsetY = 0;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    });

    // Initial draw
    if (images[0]) {
      const img = images[0];
      const viewWidth = window.innerWidth;
      const viewHeight = window.innerHeight;
      const imgRatio = img.width / img.height;
      const canvasRatio = viewWidth / viewHeight;

      let drawWidth: number;
      let drawHeight: number;
      let offsetX: number;
      let offsetY: number;

      if (canvasRatio > imgRatio) {
        drawWidth = viewWidth;
        drawHeight = viewWidth / imgRatio;
        offsetX = 0;
        offsetY = (viewHeight - drawHeight) / 2;
      } else {
        drawHeight = viewHeight;
        drawWidth = viewHeight * imgRatio;
        offsetX = (viewWidth - drawWidth) / 2;
        offsetY = 0;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      unsubscribe();
    };
  }, [images, frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[500vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#0a0a0a]">
        {/* Premium Loading State */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#0a0a0a]"
              initial={{ opacity: 1 }}
              exit={{
                opacity: 0,
                scale: 1.1,
                filter: "blur(10px)",
              }}
              transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
            >
              {/* Animated background orbs */}
              <div className="absolute inset-0 overflow-hidden">
                <motion.div
                  className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-primary/20 blur-[100px]"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.2, 0.4, 0.2],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <motion.div
                  className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-accent-cyan/20 blur-[100px]"
                  animate={{
                    scale: [1.3, 1, 1.3],
                    opacity: [0.3, 0.2, 0.3],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </div>

              {/* Loader content */}
              <div className="relative z-10 flex flex-col items-center">
                {/* Rotating rings */}
                <div className="relative mb-12 h-32 w-32">
                  <motion.div
                    className="absolute inset-0 rounded-full border border-primary/30"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  <motion.div
                    className="absolute inset-4 rounded-full border border-accent-cyan/20"
                    animate={{ rotate: -360 }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  <motion.div
                    className="absolute inset-8 rounded-full border border-accent-pink/20"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />

                  {/* Center percentage */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.span
                      className="text-3xl font-bold text-gradient"
                      key={loadProgress}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      {loadProgress}
                    </motion.span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="relative mb-6 h-[2px] w-64 overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-accent-cyan to-accent-pink"
                    initial={{ width: "0%" }}
                    animate={{ width: `${loadProgress}%` }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                  {/* Shimmer effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </div>

                {/* Loading text */}
                <motion.p
                  className="text-xs tracking-[0.3em] text-white/40"
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  LOADING EXPERIENCE
                </motion.p>
              </div>

              {/* Decorative corner elements */}
              <div className="absolute left-8 top-8 h-20 w-20">
                <div className="absolute left-0 top-0 h-full w-[1px] bg-gradient-to-b from-white/20 to-transparent" />
                <div className="absolute left-0 top-0 h-[1px] w-full bg-gradient-to-r from-white/20 to-transparent" />
              </div>
              <div className="absolute bottom-8 right-8 h-20 w-20">
                <div className="absolute bottom-0 right-0 h-full w-[1px] bg-gradient-to-t from-white/20 to-transparent" />
                <div className="absolute bottom-0 right-0 h-[1px] w-full bg-gradient-to-l from-white/20 to-transparent" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Canvas with subtle blur to mask low-res artifacts */}
        <motion.canvas
          ref={canvasRef}
          className="h-full w-full"
          style={{ imageRendering: "auto" }}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{
            opacity: isLoading ? 0 : 1,
            scale: isLoading ? 1.1 : 1,
          }}
          transition={{ duration: 1, ease: [0.25, 0.4, 0.25, 1] }}
        />

        {/* Cinematic Grain Overlay - Premium Texture */}
        <div
          className="pointer-events-none absolute inset-0 z-10 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Fine Mesh Pattern - Distraction from blocks */}
        <div
          className="pointer-events-none absolute inset-0 z-10 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />

        {/* Cinematic letterbox effect (optional premium touch) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[15%] bg-gradient-to-b from-[#0a0a0a] to-transparent z-20" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[20%] bg-gradient-to-t from-[#0a0a0a] to-transparent z-20" />

        {/* Side vignette */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[20%] bg-gradient-to-r from-[#0a0a0a]/80 to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[20%] bg-gradient-to-l from-[#0a0a0a]/80 to-transparent z-20" />
      </div>
    </div>
  );
}
