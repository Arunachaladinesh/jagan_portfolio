"use client";

import {
  motion,
  Variants,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useState, useRef, MouseEvent } from "react";

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  techniques: string[];
  color: string;
  accent: string;
  year: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Golden Hour Series",
    category: "Portrait Photography",
    description:
      "An intimate collection capturing raw emotion and natural beauty during the magical golden hour. Each frame tells a story of fleeting light and genuine connection.",
    techniques: ["Natural Light", "35mm", "Color Grading"],
    color: "from-amber-500/20 to-orange-600/20",
    accent: "#D97706",
    year: "2024",
  },
  {
    id: 2,
    title: "Whispers of the City",
    category: "Short Film",
    description:
      "A cinematic exploration of urban solitude and human connection. This 12-minute narrative film captures the poetry hidden in everyday city moments.",
    techniques: ["Cinematography", "4K", "Narrative"],
    color: "from-cyan-500/20 to-blue-600/20",
    accent: "#06B6D4",
    year: "2024",
  },
  {
    id: 3,
    title: "Nature's Canvas",
    category: "Landscape Photography",
    description:
      "A visual journey through untouched wilderness, capturing the grandeur and tranquility of nature. Long exposures and careful composition reveal hidden worlds.",
    techniques: ["Long Exposure", "Wide Angle", "Dawn Shoots"],
    color: "from-emerald-500/20 to-teal-600/20",
    accent: "#10B981",
    year: "2023",
  },
  {
    id: 4,
    title: "The Last Frame",
    category: "Documentary Short",
    description:
      "An 8-minute documentary following three generations of photographers, exploring how the art of capturing moments has evolved from film to digital.",
    techniques: ["Documentary", "Interviews", "Archival"],
    color: "from-pink-500/20 to-rose-600/20",
    accent: "#EC4899",
    year: "2023",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 80 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2,
      ease: [0.25, 0.4, 0.25, 1] as const,
    },
  },
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse position for 3D tilt effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      variants={itemVariants}
      className="group perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="relative h-full min-h-[480px] overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-8 backdrop-blur-sm"
        style={{
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        whileHover={{
          borderColor: `${project.accent}30`,
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Animated gradient background */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${project.color}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        />

        {/* Glowing orb that follows cursor */}
        <motion.div
          className="pointer-events-none absolute h-64 w-64 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, ${project.accent}40 0%, transparent 70%)`,
            left: useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]),
            top: useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]),
            x: "-50%",
            y: "-50%",
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Large background number */}
        <div
          className="absolute -right-4 -top-8 font-mono text-[180px] font-black leading-none"
          style={{ color: `${project.accent}08` }}
        >
          0{index + 1}
        </div>

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col">
          {/* Header */}
          <div className="mb-8 flex items-start justify-between">
            <div>
              <motion.span
                className="mb-2 inline-block rounded-full border px-4 py-1.5 text-xs font-medium tracking-wider"
                style={{
                  borderColor: `${project.accent}30`,
                  color: project.accent,
                  backgroundColor: `${project.accent}10`,
                }}
              >
                {project.category}
              </motion.span>
              <p className="mt-3 text-xs text-white/30">{project.year}</p>
            </div>

            {/* Arrow icon */}
            <motion.div
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5"
              animate={{
                scale: isHovered ? 1.1 : 1,
                borderColor: isHovered
                  ? `${project.accent}50`
                  : "rgba(255,255,255,0.1)",
              }}
              transition={{ duration: 0.3 }}
            >
              <motion.svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                animate={{
                  x: isHovered ? 3 : 0,
                  y: isHovered ? -3 : 0,
                  color: isHovered ? project.accent : "rgba(255,255,255,0.5)",
                }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M7 17L17 7M17 7H7M17 7v10"
                />
              </motion.svg>
            </motion.div>
          </div>

          {/* Title */}
          <h3 className="mb-4 text-3xl font-bold md:text-4xl">
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(135deg, #fff 0%, ${project.accent} 100%)`,
              }}
            >
              {project.title}
            </span>
          </h3>

          {/* Description */}
          <p className="mb-8 flex-grow text-base leading-relaxed text-white/40">
            {project.description}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2">
            {project.techniques.map((technique) => (
              <span
                key={technique}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white/50 transition-colors duration-300 group-hover:border-white/20 group-hover:text-white/70"
              >
                {technique}
              </span>
            ))}
          </div>

          {/* Bottom gradient line */}
          <motion.div
            className="absolute bottom-0 left-0 h-[2px] w-full"
            style={{
              background: `linear-gradient(90deg, transparent 0%, ${project.accent} 50%, transparent 100%)`,
            }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isHovered ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0a0a0a] px-6 py-32 md:px-12 lg:px-20">
      {/* Background elements */}
      <div className="pointer-events-none absolute inset-0">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Glowing orbs */}
        <motion.div
          className="absolute -left-60 top-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[150px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute -right-60 bottom-40 h-[500px] w-[500px] rounded-full bg-accent-pink/10 blur-[150px]"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.15, 0.1, 0.15],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.4, 0.25, 1] }}
          className="mb-24"
        >
          <div className="flex items-center gap-6 mb-8">
            <span className="text-xs tracking-[0.3em] text-primary">
              GALLERY
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-primary/30 to-transparent" />
          </div>

          <h2 className="mb-8 text-5xl font-bold md:text-7xl lg:text-8xl">
            Featured <span className="text-gradient">Works</span>
          </h2>

          <p className="max-w-2xl text-lg text-white/40 md:text-xl">
            A curated collection of work that showcases my passion for
            <span className="text-white/60"> visual storytelling</span>,{" "}
            <span className="text-white/60">cinematic photography</span>, and{" "}
            <span className="text-white/60">compelling narratives</span>.
          </p>
        </motion.div>

        {/* Projects grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-8 md:grid-cols-2"
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 flex justify-center"
        >
          <button className="group relative overflow-hidden rounded-full border border-white/10 bg-white/5 px-10 py-5 font-medium transition-all duration-500 hover:border-primary/50 hover:bg-primary/10">
            <span className="relative z-10 flex items-center gap-3">
              <span>View Full Gallery</span>
              <motion.svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </motion.svg>
            </span>

            {/* Hover gradient */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent-cyan/20 to-primary/20"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.6 }}
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
