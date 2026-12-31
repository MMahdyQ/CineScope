import { useEffect, useState } from "react";
import { useParams } from "react-router";
import type { Movie, Status, TvDetails, Video } from "../types/types";
import { getTvDetails, getTvVideo } from "../api/tmdb";
import imdb_icon from "../assets/icons/imdb-icon.svg";
import { useWatchlistToggle } from "../hooks/useWatchlistToggle";

const TvDetailsPage = () => {
  const { id } = useParams();
  const [status, setStatus] = useState<Status>("loading");
  const [tvSeries, setTvSeries] = useState<TvDetails | null>(null);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);

  const watchlistItem: Movie | null = tvSeries
    ? {
        id: tvSeries.id,
        title: tvSeries.name,
        poster_path: tvSeries.poster_path,
        release_date: tvSeries.first_air_date,
        vote_average: tvSeries.vote_average,
        backdrop_path: tvSeries.backdrop_path,
        media_type: "tv",
      }
    : null;

  const { isInWatchlist, toggle } = useWatchlistToggle(watchlistItem);

  useEffect(() => {
    const getTvSeries = async () => {
      try {
        if (!id) return;
        const tvDetails = await getTvDetails(id);
        const videos = await getTvVideo(id);

        const trailer = videos.results.find(
          (video: Video) =>
            video.site === "YouTube" && video.type === "Trailer",
        );

        setTrailerKey(trailer?.key ?? null);

        setTvSeries(tvDetails);
        setStatus("success");
      } catch (error) {
        setStatus("error");
        console.error(error);
      }
    };
    getTvSeries();
  }, [id]);

  if (status === "loading") return <p>loading...</p>;
  if (status === "error") return <p>Something went wrong</p>;
  if (!tvSeries) return <p role="alert">try again</p>;

  return (
    <div className="flex gap-6">
      <div>
        {tvSeries.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${tvSeries.poster_path}`}
            alt={tvSeries.name}
            className="aspect-2/3 rounded-xl"
          />
        ) : (
          <div className="bg-gray-700 rounded-xl aspect-2/3"></div>
        )}
      </div>
      <div className="flex flex-col gap-6">
        <h2>{tvSeries.name}</h2>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <img src={imdb_icon} alt="" />
            <span>{tvSeries.vote_average.toFixed(1)}</span>
          </div>
          <span>
            {tvSeries.number_of_seasons}S.{tvSeries.number_of_episodes}E
          </span>
          <span>{tvSeries.first_air_date.slice(0, 4)}</span>
        </div>
        <div className="flex items-center gap-2">
          {tvSeries.genres.map((genre) => (
            <span
              key={genre.id}
              className="bg-[#1d293d] rounded-2xl px-3 py-1.5"
            >
              {genre.name}
            </span>
          ))}
        </div>
        <p>{tvSeries.overview}</p>
        <div className="flex items-center gap-6">
          {trailerKey && (
            <a
              href={`https://www.youtube.com/watch?v=${trailerKey}`}
              target="_blank"
              rel="noreferrer"
              className="bg-[#193cb8] text-[#bedbff] rounded-2xl h-12 px-4 flex gap-1 items-center cursor-pointer"
            >
              مشاهده تریلر
            </a>
          )}
          <button
            onClick={toggle}
            className={`${isInWatchlist ? "bg-[#9f0712] text-[#ffc9c9]" : "bg-[#193cb8] text-[#bedbff] "} rounded-2xl h-12 px-4 cursor-pointer`}
          >
            {isInWatchlist ? "حذف از لیست تماشا" : "افزودن به لیست تماشا"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TvDetailsPage;
