"use client";

import { useRef, useEffect, useCallback } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

type CleanupFn = () => void;

/**
 * Custom hook for GSAP animations with proper React cleanup
 * @param animationFn - Function that sets up animations and returns cleanup
 * @param deps - Dependencies array (like useEffect)
 */
export function useGSAP(
  animationFn: (context: gsap.Context) => CleanupFn | void,
  deps: React.DependencyList = []
) {
  const contextRef = useRef<gsap.Context | null>(null);

  useEffect(() => {
    // Skip animations if reduced motion is preferred
    if (prefersReducedMotion) return;

    // Create GSAP context for proper cleanup
    contextRef.current = gsap.context(() => {
      animationFn(contextRef.current!);
    });

    return () => {
      // Cleanup all GSAP animations in this context
      contextRef.current?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/**
 * Hook for scroll-triggered animations
 */
export function useScrollTrigger(
  triggerRef: React.RefObject<HTMLElement>,
  animationFn: () => gsap.core.Tween | gsap.core.Timeline,
  options?: ScrollTrigger.Vars
) {
  useEffect(() => {
    const triggerElement = triggerRef.current;
    if (!triggerElement || prefersReducedMotion) return;

    const animation = animationFn();

    ScrollTrigger.create({
      trigger: triggerElement,
      start: "top 80%",
      toggleActions: "play none none reverse",
      ...options,
      animation,
    });

    return () => {
      animation.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === triggerElement) {
          st.kill();
        }
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/**
 * Hook for magnetic hover effect
 */
export function useMagnetic(
  ref: React.RefObject<HTMLElement>,
  strength = 0.3
) {
  useEffect(() => {
    if (!ref.current || prefersReducedMotion) return;

    const element = ref.current;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(element, {
        x: x * strength,
        y: y * strength,
        duration: 0.4,
        ease: "power4.out",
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

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [ref, strength]);
}

/**
 * Hook for card tilt effect
 */
export function useCardTilt(
  ref: React.RefObject<HTMLElement>,
  intensity = 6
) {
  const isHovered = useRef(false);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!ref.current || prefersReducedMotion) return;

      const rect = ref.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(ref.current, {
        rotateX: -y * intensity,
        rotateY: x * intensity,
        duration: 0.4,
        ease: "power2.out",
      });
    },
    [ref, intensity]
  );

  const handleMouseEnter = useCallback(() => {
    isHovered.current = true;
  }, []);

  const handleMouseLeave = useCallback(() => {
    isHovered.current = false;
    if (!ref.current) return;

    gsap.to(ref.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "power4.out",
    });
  }, [ref]);

  useEffect(() => {
    if (!ref.current || prefersReducedMotion) return;

    const element = ref.current;
    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseenter", handleMouseEnter);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseenter", handleMouseEnter);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [ref, handleMouseMove, handleMouseEnter, handleMouseLeave]);
}
