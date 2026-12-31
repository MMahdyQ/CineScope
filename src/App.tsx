import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import { Routes, Route } from "react-router";
import WatchlistPage from "./pages/WatchlistPage";
import MovieDetailPage from "./pages/MovieDetailPage";
import { useEffect } from "react";
import { useWatchlist } from "./store/watchlist";
import SearchPage from "./pages/SearchPage";
import TvDetailsPage from "./pages/TvDetailsPage";

const App = () => {
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === "watchlist-items") {
        useWatchlist.persist.rehydrate();
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  return (
    <div className="w-full flex flex-col justify-center gap-10 pt-9 pb-14 px-18">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/watchlist" element={<WatchlistPage />} />
        <Route path="/movie/:id" element={<MovieDetailPage />} />
        <Route path="/tv/:id" element={<TvDetailsPage />} />
        <Route path="/search" element={<SearchPage />} />
      </Routes>
    </div>
  );
};

export default App;
