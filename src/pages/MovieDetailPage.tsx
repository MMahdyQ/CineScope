import { useEffect, useState } from "react";
import { useParams } from "react-router";
import type { MovieDetails, Status, Video } from "../types/types";
import { getMovieDetails, getMovieVideo } from "../api/tmdb";
import trailer_icon from "../assets/icons/Trailer icon.svg";
import watchlist_icon from "../assets/icons/watchlist icon.svg";
import imdb_icon from "../assets/icons/imdb-icon.svg";
import { formatRuntime } from "../utils/formatRuntime";

const MovieDetailPage = () => {
  const { id } = useParams();
  const [movieDetails, setMovieDetails] = useState<MovieDetails | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [trailerKey, setTrailerKey] = useState<string | null>(null);

  useEffect(() => {
    const loadMovie = async () => {
      try {
        if (!id) return;
        const details = await getMovieDetails(id);
        const videos = await getMovieVideo(id);

        const trailer = videos.results.find(
          (video: Video) =>
            video.site === "YouTube" && video.type === "Trailer",
        );

        setTrailerKey(trailer?.key ?? null);

        setMovieDetails(details);
        setStatus("success");
      } catch (error) {
        setStatus("error");
        console.error(error);
      }
    };
    loadMovie();
  }, [id]);

  if (status === "loading") return <p role="alert">Loading...</p>;
  if (status === "error") return <p role="alert">Something went wrong</p>;
  if (!movieDetails) return <p role="alert">try again</p>;

  return (
    <div className="flex gap-6">
      <div>
        {movieDetails.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${movieDetails.poster_path}`}
            alt={movieDetails.title}
            className="w-76.5 h-113.5 rounded-xl"
          />
        ) : (
          <div className="bg-gray-700 rounded-xl aspect-2/3"></div>
        )}
      </div>
      <div className="flex flex-col gap-6">
        <h2>{movieDetails.title}</h2>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <img src={imdb_icon} alt="" />
            <span>{movieDetails.vote_average.toFixed(1)}</span>
          </div>
          <div className="h-1.5 w-1.5 bg-[#D9D9D9] rounded-full"></div>
          <span>{formatRuntime(movieDetails.runtime)}</span>
          <div className="h-1.5 w-1.5 bg-[#D9D9D9] rounded-full"></div>
          <span>{movieDetails.release_date.slice(0, 4)}</span>
        </div>
        <div className="flex items-center gap-2">
          {movieDetails.genres.map((genre) => (
            <span
              key={genre.id}
              className="bg-[#1d293d] rounded-2xl px-3 py-1.5"
            >
              {genre.name}
            </span>
          ))}
        </div>

        <p>{movieDetails.overview}</p>

        <div className="flex items-center gap-6">
          {trailerKey && (
            <a
              href={`https://www.youtube.com/watch?v=${trailerKey}`}
              target="_blank"
              rel="noreferrer"
              className="bg-[#193cb8] text-[#bedbff] rounded-2xl h-12 px-2 flex gap-1 items-center cursor-pointer"
            >
              مشاهده تریلر
              <img src={trailer_icon} alt="" />
            </a>
          )}
          <button className="bg-[#193cb8] text-[#bedbff] rounded-2xl h-12 px-2 flex gap-1 items-center cursor-pointer">
            <img src={watchlist_icon} alt="" />
            لیست تماشا
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailPage;
