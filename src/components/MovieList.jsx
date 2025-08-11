import MovieItem from "./MovieItem";

export default function MovieList({ movies, onWatched, onDelete, disabled }) {
  if (movies.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🎬</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          No movies yet
        </h3>
        <p className="text-gray-600">Add your first movie to get started!</p>
      </div>
    );
  }

  const watchedMovies = movies.filter((m) => m.watched);
  const unwatchedMovies = movies.filter((m) => !m.watched);

  return (
    <div className="space-y-8">
      {unwatchedMovies.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            📅 To Watch ({unwatchedMovies.length})
          </h2>
          <div className="grid gap-4">
            {unwatchedMovies.map((movie) => (
              <MovieItem
                key={
                  (movie._id && (movie._id.$oid || movie._id)) || Math.random()
                }
                movie={movie}
                onWatched={onWatched}
                onDelete={onDelete}
                disabled={disabled}
              />
            ))}
          </div>
        </div>
      )}

      {watchedMovies.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            ✅ Watched ({watchedMovies.length})
          </h2>
          <div className="grid gap-4">
            {watchedMovies.map((movie) => (
              <MovieItem
                key={
                  (movie._id && (movie._id.$oid || movie._id)) || Math.random()
                }
                movie={movie}
                onWatched={onWatched}
                onDelete={onDelete}
                disabled={disabled}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
