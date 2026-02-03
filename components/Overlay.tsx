"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Floating particle component
const FloatingParticle = ({
  delay,
  size,
  x,
  duration,
}: {
  delay: number;
  size: number;
  x: string;
  duration: number;
}) => (
  <motion.div
    className="absolute rounded-full bg-gradient-to-r from-primary/30 to-accent-cyan/30 blur-sm"
    style={{
      width: size,
      height: size,
      left: x,
    }}
    initial={{ y: "100vh", opacity: 0 }}
    animate={{
      y: "-100vh",
      opacity: [0, 1, 1, 0],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: "linear",
    }}
  />
);

// Animated character component for text reveal
const AnimatedText = ({
  text,
  delay = 0,
  className = "",
}: {
  text: string;
  delay?: number;
  className?: string;
}) => {
  const letters = text.split("");

  return (
    <span className={`inline-block ${className}`}>
      {letters.map((letter, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0, y: 50, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.8,
            delay: delay + i * 0.03,
            ease: [0.25, 0.4, 0.25, 1],
          }}
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </span>
  );
};

// Glowing orb component
const GlowingOrb = ({
  color,
  size,
  position,
  blur,
}: {
  color: string;
  size: string;
  position: string;
  blur: string;
}) => (
  <motion.div
    className={`absolute ${size} ${position} rounded-full ${color} ${blur} pointer-events-none`}
    animate={{
      scale: [1, 1.2, 1],
      opacity: [0.3, 0.5, 0.3],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Section 1: Name & Title (0% - 30% scroll)
  const section1Opacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.25],
    [1, 1, 0],
  );
  const section1Y = useTransform(scrollYProgress, [0, 0.25], [0, -150]);
  const section1Scale = useTransform(scrollYProgress, [0, 0.25], [1, 0.9]);

  // Section 2: Experience (25% - 55% scroll)
  const section2Opacity = useTransform(
    scrollYProgress,
    [0.2, 0.3, 0.45, 0.55],
    [0, 1, 1, 0],
  );
  const section2Y = useTransform(
    scrollYProgress,
    [0.2, 0.3, 0.55],
    [100, 0, -80],
  );
  const section2X = useTransform(
    scrollYProgress,
    [0.2, 0.3, 0.55],
    [-50, 0, 50],
  );

  // Section 3: Philosophy (50% - 80% scroll)
  const section3Opacity = useTransform(
    scrollYProgress,
    [0.5, 0.6, 0.75, 0.85],
    [0, 1, 1, 0],
  );
  const section3Y = useTransform(
    scrollYProgress,
    [0.5, 0.6, 0.85],
    [100, 0, -80],
  );
  const section3X = useTransform(
    scrollYProgress,
    [0.5, 0.6, 0.85],
    [50, 0, -50],
  );

  // CTA / Scroll indicator (85% - 100% scroll)
  const ctaOpacity = useTransform(scrollYProgress, [0.85, 0.95], [0, 1]);
  const ctaY = useTransform(scrollYProgress, [0.85, 0.95], [50, 0]);
  const ctaScale = useTransform(scrollYProgress, [0.85, 0.95], [0.8, 1]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-10 h-[500vh]"
    >
      {/* Ambient floating particles */}
      <div className="fixed inset-0 overflow-hidden">
        <FloatingParticle delay={0} size={4} x="10%" duration={15} />
        <FloatingParticle delay={2} size={6} x="20%" duration={18} />
        <FloatingParticle delay={4} size={3} x="30%" duration={12} />
        <FloatingParticle delay={1} size={5} x="50%" duration={20} />
        <FloatingParticle delay={3} size={4} x="70%" duration={16} />
        <FloatingParticle delay={5} size={7} x="80%" duration={14} />
        <FloatingParticle delay={2.5} size={3} x="90%" duration={17} />
      </div>

      {/* Glowing orbs for ambiance */}
      <div className="fixed inset-0 overflow-hidden">
        <GlowingOrb
          color="bg-primary/20"
          size="w-96 h-96"
          position="-top-48 -left-48"
          blur="blur-[120px]"
        />
        <GlowingOrb
          color="bg-accent-cyan/15"
          size="w-80 h-80"
          position="top-1/3 -right-40"
          blur="blur-[100px]"
        />
        <GlowingOrb
          color="bg-accent-pink/10"
          size="w-72 h-72"
          position="bottom-20 left-1/4"
          blur="blur-[80px]"
        />
      </div>

      <div className="sticky top-0 flex h-screen w-full items-center justify-center">
        {/* Section 1: Hero / Name */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
          style={{
            opacity: section1Opacity,
            y: section1Y,
            scale: section1Scale,
          }}
        >
          {/* Decorative line */}
          <motion.div
            className="absolute top-1/4 left-1/2 h-px w-32 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/50 to-transparent"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.3 }}
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mb-6"
          >
            <span className="group relative inline-block overflow-hidden rounded-full border border-white/10 bg-white/5 px-6 py-2 text-xs tracking-[0.3em] text-white/60 backdrop-blur-sm">
              <span className="relative z-10">WELCOME TO MY UNIVERSE</span>
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent-cyan/20"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  duration: 2,
                  delay: 1,
                  repeat: Infinity,
                  repeatDelay: 3,
                }}
              />
            </span>
          </motion.div>

          <div className="relative mb-8">
            <motion.h1
              className="text-7xl font-black tracking-tighter md:text-9xl lg:text-[12rem]"
              style={{ lineHeight: 0.9 }}
            >
              <AnimatedText
                text="JAGAN"
                delay={0.7}
                className="text-gradient"
              />
            </motion.h1>

            {/* Glowing underline */}
            <motion.div
              className="absolute -bottom-4 left-1/2 h-1 w-3/4 -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-primary to-transparent"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <p className="text-xl font-extralight tracking-[0.2em] text-white/60 md:text-2xl">
              CREATIVE DEVELOPER
            </p>
            <div className="flex items-center gap-4 text-sm text-white/40">
              <span>NEXTJS</span>
              <span className="h-1 w-1 rounded-full bg-primary" />
              <span>REACT</span>
              <span className="h-1 w-1 rounded-full bg-accent-cyan" />
              <span>TYPESCRIPT</span>
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2 }}
            className="absolute bottom-16 flex flex-col items-center gap-3"
          >
            <motion.span
              className="text-[10px] tracking-[0.4em] text-white/30"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              SCROLL TO EXPLORE
            </motion.span>

            <div className="relative h-16 w-[1px]">
              <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent" />
              <motion.div
                className="absolute top-0 h-8 w-full bg-gradient-to-b from-primary to-transparent"
                animate={{ y: [0, 32, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Section 2: What I Do */}
        <motion.div
          className="absolute inset-0 flex items-center px-8 md:px-20 lg:px-32"
          style={{ opacity: section2Opacity, y: section2Y, x: section2X }}
        >
          <div className="max-w-4xl">
            {/* Section number */}
            <motion.div className="mb-8 flex items-center gap-6">
              <span className="font-mono text-7xl font-bold text-white/5">
                01
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-accent-cyan/50 to-transparent" />
              <span className="text-xs tracking-[0.3em] text-accent-cyan">
                WHAT I DO
              </span>
            </motion.div>

            <h2 className="mb-8 text-5xl font-bold leading-[1.1] md:text-7xl lg:text-8xl">
              I build{" "}
              <span className="relative">
                <span className="text-gradient">digital</span>
                <motion.span
                  className="absolute -bottom-2 left-0 h-[3px] w-full bg-gradient-to-r from-primary via-accent-cyan to-primary"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.8 }}
                />
              </span>
              <br />
              <span className="text-gradient">experiences</span>
            </h2>

            <p className="max-w-xl text-lg leading-relaxed text-white/40 md:text-xl">
              Crafting{" "}
              <span className="text-white/70">immersive web applications</span>{" "}
              with cutting-edge technologies. From{" "}
              <span className="text-accent-cyan/70">
                interactive animations
              </span>{" "}
              to <span className="text-primary/70">scalable architectures</span>
              .
            </p>

            {/* Decorative elements */}
            <div className="mt-12 flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-sm text-white/30">Web Development</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-accent-cyan" />
                <span className="text-sm text-white/30">Creative Coding</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-accent-pink" />
                <span className="text-sm text-white/30">UI/UX Design</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Section 3: Philosophy */}
        <motion.div
          className="absolute inset-0 flex items-center justify-end px-8 md:px-20 lg:px-32"
          style={{ opacity: section3Opacity, y: section3Y, x: section3X }}
        >
          <div className="max-w-4xl text-right">
            {/* Section number */}
            <motion.div className="mb-8 flex items-center gap-6">
              <span className="text-xs tracking-[0.3em] text-accent-pink">
                MY APPROACH
              </span>
              <span className="h-px flex-1 bg-gradient-to-l from-accent-pink/50 to-transparent" />
              <span className="font-mono text-7xl font-bold text-white/5">
                02
              </span>
            </motion.div>

            <h2 className="mb-8 text-5xl font-bold leading-[1.1] md:text-7xl lg:text-8xl">
              Bridging{" "}
              <span className="relative">
                <span className="text-gradient-hover">design</span>
              </span>
              <br />
              <span className="text-white/90">&</span>{" "}
              <span className="text-gradient-hover">engineering</span>
            </h2>

            <p className="ml-auto max-w-xl text-lg leading-relaxed text-white/40 md:text-xl">
              Where <span className="text-white/70">aesthetic vision</span>{" "}
              meets{" "}
              <span className="text-accent-pink/70">technical precision</span>.
              Creating seamless experiences that{" "}
              <span className="text-white/70">captivate and perform</span>.
            </p>

            {/* Philosophy pillars */}
            <div className="mt-12 grid grid-cols-3 gap-6 text-left">
              {[
                { label: "Design", value: "Pixel Perfect" },
                { label: "Code", value: "Clean & Scalable" },
                { label: "Result", value: "Premium Quality" },
              ].map((item, i) => (
                <div key={i} className="border-t border-white/10 pt-4">
                  <p className="text-xs text-white/30">{item.label}</p>
                  <p className="mt-1 text-sm font-medium text-white/60">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{ opacity: ctaOpacity, y: ctaY, scale: ctaScale }}
        >
          {/* Animated ring */}
          <div className="relative mb-12">
            <motion.div
              className="absolute inset-0 rounded-full border border-primary/30"
              style={{ width: 200, height: 200, margin: "auto" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-4 rounded-full border border-accent-cyan/20"
              style={{ width: 168, height: 168, margin: "auto" }}
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            />
          </div>

          <motion.span className="mb-4 text-xs tracking-[0.4em] text-white/30">
            CONTINUE SCROLLING
          </motion.span>

          <h2 className="mb-8 text-center text-4xl font-bold md:text-6xl">
            Explore my{" "}
            <span className="relative">
              <span className="text-gradient">work</span>
              <motion.span
                className="absolute -bottom-2 left-0 h-[2px] w-full bg-gradient-to-r from-primary to-accent-cyan"
                animate={{ scaleX: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </span>
          </h2>

          <motion.div
            className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-sm"
            animate={{
              y: [0, 15, 0],
              boxShadow: [
                "0 0 20px rgba(139, 92, 246, 0)",
                "0 0 40px rgba(139, 92, 246, 0.3)",
                "0 0 20px rgba(139, 92, 246, 0)",
              ],
            }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-white/50"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
