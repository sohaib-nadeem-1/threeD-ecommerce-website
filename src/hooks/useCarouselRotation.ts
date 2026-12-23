import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { gsap } from "@/lib/gsap";

const DRAG_DEGREES_PER_PIXEL = 0.16;

/**
 * Rotation state for a circular carousel. The angle lives in a ref so 60 fps
 * updates never re-render React; only the active index does.
 */
export function useCarouselRotation(count: number) {
  const step = 360 / count;
  const angle = useRef(0);
  const listener = useRef<((angle: number) => void) | null>(null);
  const drag = useRef<{ x: number; start: number; velocity: number; lastX: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [dragging, setDragging] = useState(false);

  const apply = useCallback(
    (value: number) => {
      angle.current = value;
      listener.current?.(value);
      setIndex((((Math.round(-value / step) % count) + count) % count));
    },
    [count, step],
  );

  const tweenTo = useCallback(
    (target: number, duration = 1.1) => {
      gsap.to(angle, {
        current: target,
        duration,
        ease: "power3.out",
        overwrite: true,
        onUpdate: () => apply(angle.current),
      });
    },
    [apply],
  );

  /** Turns by whole slots from wherever the ring is currently heading. */
  const turn = useCallback(
    (slots: number) => tweenTo((Math.round(angle.current / step) - slots) * step),
    [step, tweenTo],
  );

  /** Goes to a slot the short way round. */
  const goTo = useCallback(
    (target: number) => {
      const current = Math.round(-angle.current / step);
      let delta = (((target - current) % count) + count) % count;
      if (delta > count / 2) delta -= count;
      turn(delta);
    },
    [count, step, turn],
  );

  const onAngle = useCallback((callback: ((angle: number) => void) | null) => {
    listener.current = callback;
    callback?.(angle.current);
  }, []);

  useEffect(() => () => gsap.killTweensOf(angle), []);

  const handlers = {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      if (event.button !== 0) return;
      gsap.killTweensOf(angle);
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = { x: event.clientX, start: angle.current, velocity: 0, lastX: event.clientX };
      setDragging(true);
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (!drag.current) return;
      drag.current.velocity = event.clientX - drag.current.lastX;
      drag.current.lastX = event.clientX;
      apply(drag.current.start + (event.clientX - drag.current.x) * DRAG_DEGREES_PER_PIXEL);
    },
    onPointerUp: () => {
      if (!drag.current) return;
      const throwBy = drag.current.velocity * DRAG_DEGREES_PER_PIXEL * 9;
      drag.current = null;
      setDragging(false);
      tweenTo(Math.round((angle.current + throwBy) / step) * step, 0.9);
    },
  };

  return {
    index,
    angle,
    dragging,
    turn,
    goTo,
    onAngle,
    handlers: { ...handlers, onPointerCancel: handlers.onPointerUp },
  };
}
