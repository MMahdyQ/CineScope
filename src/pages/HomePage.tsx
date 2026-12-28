import { useEffect, useState } from "react";
import { getPopular } from "../api/tmdb";
import type { Movie } from "../types/types";
import MovieCard from "../components/MovieCard";
import left_icon from "../assets/icons/Left Icon.svg";

type Status = "loading" | "success" | "error";

const HomePage = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    const get = async () => {
      try {
        const call = await getPopular();
        setMovies(call.results);
        setStatus("success");
      } catch (error) {
        setStatus("error");
        console.error(error);
      }
    };
    get();
  }, []);

  if (status === "loading") return <p>Loading...</p>;
  if (status === "error") return <p>Something went wrong</p>;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between px-1">
        <h2 className="text-white font-medium text-2xl">جدیدترین فیلم‌ها</h2>
        <button className="text-[#bedbff] flex gap-1 cursor-pointer items-center">
          مشاهده همه <img src={left_icon} alt="" />
        </button>
      </div>
      <div className="flex gap-3">
        {movies.slice(0, 6).map((movie) => (
          <MovieCard
            key={movie.id}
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

export default HomePage;
