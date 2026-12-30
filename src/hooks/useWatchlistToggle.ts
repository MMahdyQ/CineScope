import { useWatchlist } from "../store/watchlist";
import type { Movie } from "../types/types";

export const useWatchlistToggle = (movie: Movie | null) => {
  const addToWatchlist = useWatchlist((state) => state.addItem);
  const removeFromWatchlist = useWatchlist((state) => state.removeItem);

  const isInWatchlist = useWatchlist((state) =>
    state.items.some((item) => item.id === movie?.id),
  );

  const toggle = () => {
    if (!movie) return;

    if (isInWatchlist) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };
  return { isInWatchlist, toggle };
};
