import { useEffect, useState } from "react";
import {
  fetchAllMovies,
  createMovieApi,
  markWatchedApi,
  deleteOneApi,
  deleteAllApi,
} from "./api";
import MovieForm from "./components/MovieForm";
import MovieList from "./components/MovieList";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadMovies() {
    setLoading(true);
    setError("");
    try {
      const data = await fetchAllMovies();
      setMovies(data);
    } catch (e) {
      setError(e?.response?.data || e?.message || "Failed to fetch movies");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMovies();
  }, []);

  async function handleCreateMovie(movieData) {
    setLoading(true);
    setError("");
    try {
      await createMovieApi(movieData);
      await loadMovies();
    } catch (e) {
      setError(e?.response?.data || e?.message || "Failed to create movie");
    } finally {
      setLoading(false);
    }
  }

  async function handleMarkWatched(id) {
    setLoading(true);
    setError("");
    try {
      await markWatchedApi(id);
      await loadMovies();
    } catch (e) {
      setError(e?.response?.data || e?.message || "Failed to mark as watched");
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteMovie(id) {
    if (!confirm("Are you sure you want to delete this movie?")) return;

    setLoading(true);
    setError("");
    try {
      await deleteOneApi(id);
      await loadMovies();
    } catch (e) {
      setError(e?.response?.data || e?.message || "Failed to delete movie");
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteAllMovies() {
    if (
      !confirm(
        "Are you sure you want to delete ALL movies? This cannot be undone!"
      )
    )
      return;

    setLoading(true);
    setError("");
    try {
      await deleteAllApi();
      await loadMovies();
    } catch (e) {
      setError(
        e?.response?.data || e?.message || "Failed to delete all movies"
      );
    } finally {
      setLoading(false);
    }
  }

  const totalMovies = movies.length;
  const watchedCount = movies.filter((m) => m.watched).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            🎬 Netflix Watchlist
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            Keep track of movies you want to watch
          </p>
          {totalMovies > 0 && (
            <div className="flex justify-center gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {totalMovies}
                </div>
                <div className="text-sm text-gray-600">Total Movies</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {watchedCount}
                </div>
                <div className="text-sm text-gray-600">Watched</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {totalMovies - watchedCount}
                </div>
                <div className="text-sm text-gray-600">To Watch</div>
              </div>
            </div>
          )}
        </header>
        Add Movie Section
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            ➕ Add New Movie
          </h2>
          <MovieForm onCreate={handleCreateMovie} disabled={loading} />
        </section>
        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex">
              <div className="text-red-400 mr-2">⚠️</div>
              <div className="text-red-800">
                <strong>Error:</strong> {error}
              </div>
            </div>
          </div>
        )}
        {/* Loading Indicator */}
        {loading && (
          <div className="text-center py-8">
            <div className="inline-flex items-center px-6 py-3 font-semibold leading-6 text-sm shadow rounded-lg text-blue-600 bg-blue-50 border border-blue-200">
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-600"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Loading...
            </div>
          </div>
        )}
        {/* Delete All Button */}
        {movies.length > 0 && (
          <div className="text-center mb-8">
            <button
              onClick={handleDeleteAllMovies}
              disabled={loading}
              className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              🗑️ Delete All Movies
            </button>
          </div>
        )}
        {/* Movie List */}
        <MovieList
          movies={movies}
          onWatched={handleMarkWatched}
          onDelete={handleDeleteMovie}
          disabled={loading}
        />
      </div>
    </div>
  );
}
