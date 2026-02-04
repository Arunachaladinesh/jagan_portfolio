"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register plugins (client-side only)
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Check for reduced motion preference
export const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Get animation duration respecting reduced motion
export const getAnimationDuration = (duration: number) =>
  prefersReducedMotion ? 0.01 : duration;

// Shared easing curves (premium, smooth)
export const easing = {
  smooth: "power4.out",
  smoothInOut: "power4.inOut",
  snap: "power2.inOut",
  elastic: "elastic.out(1, 0.5)",
  expo: "expo.out",
};

// Fade in from below
export const fadeInUp = (
  element: gsap.TweenTarget,
  delay = 0,
  duration = 1.2
) => {
  return gsap.fromTo(
    element,
    { opacity: 0, y: 60 },
    {
      opacity: 1,
      y: 0,
      duration: getAnimationDuration(duration),
      delay,
      ease: easing.smooth,
    }
  );
};

// Staggered reveal for multiple elements
export const staggerReveal = (
  elements: gsap.TweenTarget,
  stagger = 0.1,
  duration = 1
) => {
  return gsap.fromTo(
    elements,
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      duration: getAnimationDuration(duration),
      stagger,
      ease: easing.smooth,
    }
  );
};

// Scroll-triggered fade in
export const createScrollFade = (
  element: gsap.TweenTarget,
  trigger: Element | string,
  options?: {
    start?: string;
    y?: number;
    duration?: number;
  }
) => {
  const { start = "top 85%", y = 80, duration = 1.2 } = options || {};

  return gsap.fromTo(
    element,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration: getAnimationDuration(duration),
      ease: easing.smooth,
      scrollTrigger: {
        trigger,
        start,
        end: "top 50%",
        toggleActions: "play none none reverse",
      },
    }
  );
};

// Hero text reveal (staggered words/characters)
export const heroTextReveal = (
  element: gsap.TweenTarget,
  delay = 0.3,
  duration = 1.4
) => {
  return gsap.fromTo(
    element,
    { opacity: 0, y: 100, rotateX: -15 },
    {
      opacity: 1,
      y: 0,
      rotateX: 0,
      duration: getAnimationDuration(duration),
      delay,
      ease: easing.smooth,
    }
  );
};

// Magnetic hover effect
export const createMagneticEffect = (
  element: HTMLElement,
  strength = 0.3
): (() => void) => {
  if (prefersReducedMotion) return () => {};

  const handleMouseMove = (e: MouseEvent) => {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(element, {
      x: x * strength,
      y: y * strength,
      duration: 0.4,
      ease: easing.smooth,
    });
  };

  const handleMouseLeave = () => {
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.3)",
    });
  };

  element.addEventListener("mousemove", handleMouseMove);
  element.addEventListener("mouseleave", handleMouseLeave);

  // Return cleanup function
  return () => {
    element.removeEventListener("mousemove", handleMouseMove);
    element.removeEventListener("mouseleave", handleMouseLeave);
  };
};

// Navigation underline animation
export const createNavUnderline = (
  link: HTMLElement,
  underline: HTMLElement
): (() => void) => {
  if (prefersReducedMotion) return () => {};

  const handleEnter = () => {
    gsap.fromTo(
      underline,
      { scaleX: 0, transformOrigin: "left" },
      { scaleX: 1, duration: 0.4, ease: easing.snap }
    );
  };

  const handleLeave = () => {
    gsap.to(underline, {
      scaleX: 0,
      transformOrigin: "right",
      duration: 0.3,
      ease: "power2.in",
    });
  };

  link.addEventListener("mouseenter", handleEnter);
  link.addEventListener("mouseleave", handleLeave);

  return () => {
    link.removeEventListener("mouseenter", handleEnter);
    link.removeEventListener("mouseleave", handleLeave);
  };
};

// Project card tilt (reduced intensity for sophistication)
export const createCardTilt = (
  card: HTMLElement,
  intensity = 6
): (() => void) => {
  if (prefersReducedMotion) return () => {};

  const handleMouseMove = (e: MouseEvent) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(card, {
      rotateX: -y * intensity,
      rotateY: x * intensity,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: easing.smooth,
    });
  };

  card.addEventListener("mousemove", handleMouseMove);
  card.addEventListener("mouseleave", handleMouseLeave);

  return () => {
    card.removeEventListener("mousemove", handleMouseMove);
    card.removeEventListener("mouseleave", handleMouseLeave);
  };
};

export { gsap, ScrollTrigger };
