import { useEffect, useState } from "react";
import { getNowPlaying, getOnTheAir } from "../api/tmdb";
import type { Movie, TvShow } from "../types/types";
import MovieSection from "../components/MovieSection";

type Status = "loading" | "success" | "error";

const HomePage = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [series, setSeries] = useState<Movie[]>([]);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    const get = async () => {
      try {
        const movieCall = await getNowPlaying();
        const serieCall = await getOnTheAir();

        const shows = serieCall.results.map((show: TvShow) => ({
          id: show.id,
          title: show.name,
          poster_path: show.poster_path,
          release_date: show.first_air_date,
          vote_average: show.vote_average,
          backdrop_path: show.backdrop_path,
        }));

        setMovies(movieCall.results);
        setSeries(shows);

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
      <MovieSection title="جدیدترین سریال‌ها" movies={series} />
    </>
  );
};

export default HomePage;
