export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
  backdrop_path: string | null;
  media_type?: "movie" | "tv";
}

export interface TvShow {
  id: number;
  name: string;
  poster_path: string | null;
  first_air_date: string;
  vote_average: number;
  backdrop_path: string;
}

export type Status = "loading" | "success" | "error";

interface Genre {
  id: number;
  name: string;
}
export interface MovieDetails {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
  genres: Genre[];
  backdrop_path: string | null;
  runtime: number;
}

export interface Video {
  key: string;
  site: string;
  type: string;
}

export interface TvDetails {
  id: number;
  name: string;
  overview: string;
  poster_path: string | null;
  first_air_date: string;
  vote_average: number;
  genres: Genre[];
  backdrop_path: string | null;
  number_of_episodes: number;
  number_of_seasons: number;
}
