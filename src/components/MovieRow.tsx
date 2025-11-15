import MovieCard from "./MovieCard";

export default function MovieRow({ title, movies }: any) {
  return (
    <div className="px-6 mt-8">
      <h2 className="text-xl font-bold mb-3">{title}</h2>

      <div className="flex gap-4 overflow-x-scroll scrollbar-hide">
        {movies?.map((movie: any) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}
