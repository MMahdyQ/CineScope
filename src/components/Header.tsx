import placeholder_search_icon from "../assets/icons/Right Icon.svg";
import search_icon from "../assets/icons/Left Search Icon.svg";
import { Link } from "react-router";
// import HomePage from "../pages/HomePage";
// import WatchlistPage from "../pages/WatchlistPage";

const Header = () => {
  return (
    <header className="w-full flex items-center justify-between">
      <nav className="flex items-center gap-8 text-white">
        <Link to="/">خانه</Link>
        <Link to="/watchlist">لیست تماشا</Link>
      </nav>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 h-12 px-4 border border-[#314158] rounded-3xl w-122 focus-within:border-[#bedbff]">
          <img src={placeholder_search_icon} alt="" />
          <input
            type="search"
            placeholder="فیلم یا سریالی که دنبالشی رو به انگلیسی بنویس"
            className="flex-1 text-gray-300 text-sm placeholder:text-[#314158] outline-none h-full leading-normal"
          />
        </div>
        <button
          type="button"
          className="h-12 w-12 rounded-full bg-[#bedbff] flex justify-center items-center"
          aria-label="جست و جو"
        >
          <img src={search_icon} alt="" />
        </button>
      </div>
      <h1 className="text-[#bedbff] font-bold text-2xl">Cine Scope</h1>
    </header>
  );
};

export default Header;
