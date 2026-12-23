import { useEffect, useState, type RefObject } from "react";

/** Tracks visibility so off-screen 3D scenes can stop rendering. */
export function useInViewport(ref: RefObject<Element | null>, margin = "150px") {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: margin,
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, margin]);
  return visible;
}
