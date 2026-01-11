"use client";

import { useEffect, useRef, useState, RefObject } from "react";

interface UseScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export const useScrollAnimation = <T extends HTMLElement>(
  options: UseScrollAnimationOptions = {}
): [RefObject<T | null>, boolean] => {
  const { threshold = 0.1, rootMargin = "0px 0px -20px 0px", triggerOnce = true } = options;
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Check if element is already in viewport on mount
    const rect = element.getBoundingClientRect();
    const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
    
    if (isInViewport) {
      // Small delay to ensure CSS transitions work properly
      const timer = setTimeout(() => setIsVisible(true), 50);
      if (triggerOnce) return () => clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) {
            observer.disconnect();
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce]);

  return [ref, isVisible];
};

// Hook for multiple elements with staggered animation
export const useStaggeredAnimation = (
  count: number,
  options: UseScrollAnimationOptions & { staggerDelay?: number } = {}
): [RefObject<HTMLDivElement | null>, boolean[]] => {
  const { staggerDelay = 100, ...observerOptions } = options;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [visibleItems, setVisibleItems] = useState<boolean[]>(Array(count).fill(false));
  const hasTriggered = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || hasTriggered.current) return;

    const triggerAnimation = () => {
      if (hasTriggered.current) return;
      hasTriggered.current = true;
      
      // Stagger the visibility of each item
      for (let i = 0; i < count; i++) {
        setTimeout(() => {
          setVisibleItems((prev) => {
            const next = [...prev];
            next[i] = true;
            return next;
          });
        }, i * staggerDelay);
      }
    };

    // Check if container is already in viewport
    const rect = container.getBoundingClientRect();
    const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
    
    if (isInViewport) {
      setTimeout(triggerAnimation, 100);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          triggerAnimation();
          observer.disconnect();
        }
      },
      { threshold: observerOptions.threshold ?? 0.05, rootMargin: observerOptions.rootMargin ?? "0px 0px -20px 0px" }
    );

    observer.observe(container);

    return () => observer.disconnect();
  }, [count, staggerDelay, observerOptions.threshold, observerOptions.rootMargin]);

  return [containerRef, visibleItems];
};
