import placeholder_search_icon from "../assets/icons/Right Icon.svg";
import search_icon from "../assets/icons/Left Search Icon.svg";
import { Link, useNavigate } from "react-router";
import { useWatchlist } from "../store/watchlist";
import { useState } from "react";

const Header = () => {
  const [search, setSearch] = useState<string>("");
  const itemsLength = useWatchlist((state) => state.items.length);
  const navigate = useNavigate();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const query = search.trim();
    if (query !== "") navigate(`/search?q=${query}`);
  };

  return (
    <header className="w-full flex items-center justify-between">
      <nav className="flex items-center gap-8 text-white">
        <Link to="/">خانه</Link>
        <div>
          <Link to="/watchlist">لیست تماشا</Link>
          <span className="text-[10px] bg-[#193cb8] rounded-full p-1">
            {itemsLength}
          </span>
        </div>
      </nav>
      <form onSubmit={onSubmit} className="flex items-center gap-4">
        <div className="flex items-center gap-2 h-12 px-4 border border-[#314158] rounded-3xl w-122 focus-within:border-[#bedbff]">
          <img src={placeholder_search_icon} alt="" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="فیلم یا سریالی که دنبالشی رو به انگلیسی بنویس"
            className="flex-1 text-gray-300 text-sm placeholder:text-[#314158] outline-none h-full leading-normal"
          />
        </div>
        <button
          type="submit"
          className="h-12 w-12 rounded-full bg-[#bedbff] flex justify-center items-center"
          aria-label="جست و جو"
        >
          <img src={search_icon} alt="" />
        </button>
      </form>
      <h1 className="text-[#bedbff] font-bold text-2xl">CineScope</h1>
    </header>
  );
};

export default Header;
