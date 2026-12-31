import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import type { Movie, Status } from "../types/types";
import { getSearchMovies } from "../api/tmdb";
import MovieCard from "../components/MovieCard";

const SearchPage = () => {
  const [searchMovies, setSearchMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<Status>("loading");
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get("q");

  useEffect(() => {
    const searchMovie = async () => {
      try {
        if (!searchTerm) return;
        setStatus("loading");

        const search = await getSearchMovies(searchTerm);

        setSearchMovies(search.results);
        setStatus("success");
      } catch (error) {
        setStatus("error");
        console.error(error);
      }
    };
    searchMovie();
  }, [searchTerm]);

  if (!searchTerm) return <p>چیزی برای جست و جو وارد کن</p>;
  if (status === "loading") return <p>Loading...</p>;
  if (status === "error") return <p>Error. Something went wrong</p>;

  return (
    <div className="grid grid-cols-6 gap-6">
      {searchMovies.length !== 0 ? (
        searchMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
      ) : (
        <p className="col-span-6">نتیجه ای برای جست و جوی شما نداشتیم</p>
      )}
    </div>
  );
};

export default SearchPage;
