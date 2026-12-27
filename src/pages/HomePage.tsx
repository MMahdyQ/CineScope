import { useEffect, useState } from "react";
import { getPopular } from "../api/tmdb";
import type { Movie } from "../types/types";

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
    <div className="flex flex-wrap gap-3">
      {movies.map((movie) => (
        <div
          key={movie.id}
          className="flex flex-col bg-[#232332] p-4 text-white"
        >
          <h3>{movie.title}</h3>
          <span>{movie.vote_average}</span>
        </div>
      ))}
    </div>
  );
};

export default HomePage;
