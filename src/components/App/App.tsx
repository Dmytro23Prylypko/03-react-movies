import { useEffect, useState } from "react";
import { fetchMovies } from "../../services/movieService";
import type { Movie } from "../../types/movie";
import SearchBar from "../SearchBar/SearchBar";
import toast from "react-hot-toast";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";

function App() {
  const [movieName, setMovieName] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);

  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isModalShown, setIsModalShown] = useState(false);

  useEffect(() => {
    async function getMovies(movieName: string) {
      try {
        if (movieName !== "") {
          setMovies([]);
          setIsLoading(true);
          setIsError(false);
          const moviesArray = await fetchMovies(movieName);
          if (moviesArray.length === 0) {
            toast.error("No movies found for your request.");
          } else {
            setMovies(moviesArray);
          }
          setMovieName("");
        }
      } catch {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    }

    getMovies(movieName);
  }, [movieName]);

  function onSubmit(query: string) {
    setMovieName(query);
  }

  const handleMovieSelection = (movie: Movie) => {
    setSelectedMovie(movie);
    setIsModalShown(true);
  };

  const handleModalClose = () => {
    setIsModalShown(false);
    setSelectedMovie(null);
  };

  return (
    <>
      <SearchBar onSubmit={onSubmit} />
      {movies.length > 0 && (
        <MovieGrid movies={movies} onSelect={handleMovieSelection} />
      )}
      {isLoading && <Loader />}
      {isError && <ErrorMessage />}
      {isModalShown && selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={handleModalClose} />
      )}
    </>
  );
}

export default App;
