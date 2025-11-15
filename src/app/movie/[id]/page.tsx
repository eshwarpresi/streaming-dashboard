import { fetchMovieDetails } from "@/lib/omdb";

export default async function MoviePage({ params }: any) {
  const movie = await fetchMovieDetails(params.id);

  if (!movie) {
    return (
      <div className="p-10 text-center text-red-500">
        Movie not found.
      </div>
    );
  }

  return (
    <div className="p-8 mt-16">
      <a href="/" className="text-red-500">← Back</a>

      <div className="mt-6 flex gap-10">
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="w-64 rounded shadow-lg"
        />

        <div>
          <h1 className="text-3xl font-bold">{movie.Title}</h1>
          <p className="mt-4 opacity-80">{movie.Plot}</p>

          <div className="mt-4 opacity-60">
            <p><b>Year:</b> {movie.Year}</p>
            <p><b>Genre:</b> {movie.Genre}</p>
            <p><b>Runtime:</b> {movie.Runtime}</p>
            <p><b>IMDB Rating:</b> ⭐ {movie.imdbRating}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
