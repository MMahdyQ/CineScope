const url = import.meta.env.VITE_BASE_URL;
const token = import.meta.env.VITE_ACCESS_TOKEN;

const request = async (path: string) => {
  try {
    const res = await fetch(`${url}${path}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!res.ok) throw new Error("can not access to server");
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error: ", error);
    throw error;
  }
};

export const getPopular = () => request("/movie/popular");

export const getNowPlaying = () => request("/movie/now_playing");

export const getOnTheAir = () => request("/tv/on_the_air");

export const getMovieDetails = (id: string) => request(`/movie/${id}`);

export const getTvDetails = (id: string) => request(`/tv/${id}`);

export const getMovieVideo = (id: string) => request(`/movie/${id}/videos`);

export const getTvVideo = (id: string) => request(`/tv/${id}/videos`);

export const getSearchMovies = (query: string) =>
  request(`/search/movie?query=${encodeURIComponent(query)}`);
