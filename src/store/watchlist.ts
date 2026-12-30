import { create } from "zustand";
import type { Movie } from "../types/types";
import { persist } from "zustand/middleware";

interface Watchlist {
  items: Movie[];
  addItem: (movie: Movie) => void;
  removeItem: (id: number) => void;
}

export const useWatchlist = create<Watchlist>()(
  persist<Watchlist>(
    (set) => ({
      items: [],

      addItem: (movie) =>
        set((state) =>
          state.items.some((item) => item.id === movie.id)
            ? state
            : { items: [...state.items, movie] },
        ),

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),
    }),
    { name: "watchlist-items" },
  ),
);
