import { create } from "zustand";

import { persist } from "zustand/middleware";

export const useCounterStore = create(
  persist(
    (set) => ({
      count: 0,

      increment: () =>
        set((state) => ({
          count: state.count + 1,
        })),

      decrement: () =>
        set((state) => ({
          count: state.count - 1,
        })),

      reset: () =>
        set(() => ({
          count: 0,
        })),

      multiplyBy2: () =>
        set((state) => ({
          count: state.count * 2,
        })),
      divideBy2: () =>
        set((state) => ({
          count: state.count / 2,
        })),
    }),
    {
      name: "counter-storage",
    },
  ),
);
