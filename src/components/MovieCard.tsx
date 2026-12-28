import { Link } from "react-router";
import addIcon from "../assets/icons/Button.svg";
interface MovieCardProps {
  id: number;
  title: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
}

const MovieCard = ({
  id,
  title,
  poster_path,
  release_date,
  vote_average,
}: MovieCardProps) => {
  return (
    <div className="flex flex-col gap-4">
      <Link to={`/movie/${id}`}>
        {poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${poster_path}`}
            alt={title}
            className="rounded-xl aspect-2/3"
          />
        ) : (
          <div className="bg-gray-700 rounded-xl aspect-2/3"></div>
        )}
      </Link>

      <div className="flex items-center justify-between gap-2 p-1" dir="ltr">
        <div className="flex flex-col gap-1 min-w-0">
          <h3 className="truncate text-[#cad5e2]">{title}</h3>
          <div className="flex items-baseline gap-2">
            <span className="text-[#45556c]">{release_date.slice(0, 4)}</span>
            <span className="bg-[#45556c] rounded-full h-1 w-1"></span>
            <span className="text-[#45556c]">{vote_average.toFixed(1)}</span>
          </div>
        </div>
        <div>
          <button aria-label="add to watch list" className="h-9 w-9">
            <img src={addIcon} alt="" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
