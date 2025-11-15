import HeroBanner from "@/components/HeroBanner";
import MovieRow from "@/components/MovieRow";
import { fetchMovies } from "@/lib/omdb";

export default async function HomePage() {
  const action = await fetchMovies("Avengers");
  const comedy = await fetchMovies("Comedy");
  const romance = await fetchMovies("Love");
  const horror = await fetchMovies("Horror");
  const sciFi = await fetchMovies("Star");
  const thriller = await fetchMovies("Thriller");
  const animation = await fetchMovies("Animation");
  const crime = await fetchMovies("Crime");
  const drama = await fetchMovies("Drama");

  return (
    <div className="mt-20">
      <HeroBanner />

      <MovieRow title="Action Movies" movies={action} />
      <MovieRow title="Comedy Movies" movies={comedy} />
      <MovieRow title="Romance Movies" movies={romance} />
      <MovieRow title="Horror Movies" movies={horror} />
      <MovieRow title="Sci-Fi Movies" movies={sciFi} />
      <MovieRow title="Thriller Movies" movies={thriller} />
      <MovieRow title="Animation" movies={animation} />
      <MovieRow title="Crime & Mystery" movies={crime} />
      <MovieRow title="Drama Movies" movies={drama} />
    </div>
  );
}
