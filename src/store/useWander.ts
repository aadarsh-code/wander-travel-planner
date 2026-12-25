import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { initialTrip, type Trip } from "@/lib/trip";
type State = {
  saved: string[];
  trip: Trip;
  paused: boolean;
  toast: string;
  ready: boolean;
  toggle: (slug: string, name: string) => void;
  change: (values: Partial<Trip>) => void;
  notify: (text: string) => void;
};
let timer: ReturnType<typeof setTimeout>;
export const useWander = create<State>()(
  persist(
    (set, get) => ({
      saved: [],
      trip: initialTrip,
      paused: false,
      ready: false,
      toast: "",
      toggle(slug, name) {
        const saved = get().saved;
        const remove = saved.includes(slug);
        set({
          saved: remove ? saved.filter((s) => s !== slug) : [slug, ...saved],
        });
        get().notify(name + (remove ? " removed" : " saved to wishlist"));
      },
      change(values) {
        set({ trip: { ...get().trip, ...values } });
      },
      notify(toast) {
        clearTimeout(timer);
        set({ toast });
        timer = setTimeout(() => set({ toast: "" }), 2600);
      },
    }),
    {
      name: "wander-v1",
      skipHydration: true,
      storage: createJSONStorage(() => ({
        getItem: (key) => {
          try {
            return localStorage.getItem(key);
          } catch {
            return null;
          }
        },
        setItem: (key, v) => {
          try {
            localStorage.setItem(key, v);
          } catch {
            console.warn("Local storage unavailable");
          }
        },
        removeItem: (key) => localStorage.removeItem(key),
      })),
      partialize: ({ saved, trip, paused }) => ({ saved, trip, paused }),
    },
  ),
);
