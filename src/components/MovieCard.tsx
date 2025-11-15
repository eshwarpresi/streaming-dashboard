export default function MovieCard({ movie }: any) {
  return (
    <a href={`/movie/${movie.imdbID}`} className="min-w-[160px]">
      <img
        src={movie.Poster}
        className="w-40 h-56 object-cover rounded hover:scale-105 transition"
        alt={movie.Title}
      />
      <p className="mt-2 text-sm">{movie.Title}</p>
    </a>
  );
}
