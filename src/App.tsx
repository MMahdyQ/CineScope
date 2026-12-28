import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import { Routes, Route } from "react-router";
import WatchlistPage from "./pages/WatchlistPage";

const App = () => {
  return (
    <div className="w-full flex flex-col justify-center gap-10 pt-9 pb-14 px-18">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/watchlist" element={<WatchlistPage />} />
      </Routes>
    </div>
  );
};

export default App;
