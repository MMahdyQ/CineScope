import { useEffect, useState } from "react";
import { getNowPlaying } from "../api/tmdb";
import type { Movie } from "../types/types";
import MovieSection from "../components/MovieSection";

type Status = "loading" | "success" | "error";

const HomePage = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    const get = async () => {
      try {
        const call = await getNowPlaying();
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
    <>
      <MovieSection title="جدیدترین فیلم‌ها" movies={movies} />
      <MovieSection title="جدیدترین سریال‌ها" movies={movies} />
    </>
  );
};

export default HomePage;
