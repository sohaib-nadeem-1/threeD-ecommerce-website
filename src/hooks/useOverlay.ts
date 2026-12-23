import { useEffect, type RefObject } from "react";
import { useUi } from "@/store/ui";

const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled), select, [tabindex="0"]';

/** Dialog behaviour: Escape closes, Tab stays inside, focus returns to the opener. */
export function useOverlay(open: boolean, ref: RefObject<HTMLElement | null>) {
  const close = useUi((state) => state.close);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const focusables = () =>
      Array.from(ref.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
    const timer = window.setTimeout(() => {
      const list = focusables();
      (list.find((element) => element.hasAttribute("data-autofocus")) ?? list[0])?.focus();
    }, 60);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key !== "Tab") return;
      const list = focusables();
      const first = list[0];
      const last = list[list.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      opener?.focus({ preventScroll: true });
    };
  }, [open, close, ref]);
}
