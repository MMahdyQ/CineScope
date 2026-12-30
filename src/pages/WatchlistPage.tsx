import MovieCard from "../components/MovieCard";
import { useWatchlist } from "../store/watchlist";

const WatchlistPage = () => {
  const items = useWatchlist((state) => state.items);

  return (
    <div className="flex flex-col gap-6">
      <h2>لیست تماشا</h2>
      <div className="grid grid-cols-6 gap-6">
        {items.length === 0 ? (
          <p className="col-span-6">فیلم/سریالی در لیست تماشای شما نیست</p>
        ) : (
          items.map((item) => <MovieCard key={item.id} movie={item} />)
        )}
      </div>
    </div>
  );
};

export default WatchlistPage;
