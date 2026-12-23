import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** False on the server and during hydration, true after. Gates LocalStorage-backed UI. */
export const useHydrated = () =>
  useSyncExternalStore(subscribe, () => true, () => false);
