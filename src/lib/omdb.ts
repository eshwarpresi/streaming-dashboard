// src/lib/omdb.ts

const API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com/";

export async function fetchMovies(query: string) {
  try {
    const url = `${BASE_URL}?apikey=${API_KEY}&s=${query}`;
    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) {
      console.error("OMDB HTTP Error:", res.status);
      return [];
    }

    const data = await res.json();
    if (data.Response === "False") return [];

    return data.Search || [];
  } catch (e) {
    console.error("OMDB Fetch Error:", e);
    return [];
  }
}

export async function fetchMovieDetails(id: string) {
  try {
    const url = `${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`;
    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) {
      console.error("OMDB HTTP Error:", res.status);
      return null;
    }

    const data = await res.json();
    return data.Response === "True" ? data : null;
  } catch (e) {
    console.error("OMDB Fetch Error:", e);
    return null;
  }
}
