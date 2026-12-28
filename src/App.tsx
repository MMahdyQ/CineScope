import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import { Routes, Route } from "react-router";
import WatchlistPage from "./pages/WatchlistPage";
import MovieDetailPage from "./pages/MovieDetailPage";

const App = () => {
  return (
    <div className="w-full flex flex-col justify-center gap-10 pt-9 pb-14 px-18">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/watchlist" element={<WatchlistPage />} />
        <Route path="/movie/:id" element={<MovieDetailPage />} />
      </Routes>
    </div>
  );
};

export default App;
