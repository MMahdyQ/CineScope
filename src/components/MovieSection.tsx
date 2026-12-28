import left_icon from "../assets/icons/Left Icon.svg";
import type { Movie } from "../types/types";
import MovieCard from "./MovieCard";

interface MovieSectionProps {
  title: string;
  movies: Movie[];
}

const MovieSection = ({ title, movies }: MovieSectionProps) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between px-1">
        <h2 className="text-white font-medium text-2xl">{title}</h2>
        <button className="text-[#bedbff] flex gap-1 cursor-pointer items-center">
          مشاهده همه <img src={left_icon} alt="" />
        </button>
      </div>
      <div className="grid grid-cols-6 gap-3">
        {movies.slice(0, 6).map((movie) => (
          <MovieCard
            key={movie.id}
            id={movie.id}
            title={movie.title}
            poster_path={movie.poster_path}
            vote_average={movie.vote_average}
            release_date={movie.release_date}
          />
        ))}
      </div>
    </div>
  );
};

export default MovieSection;
