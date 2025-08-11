import { normalizeId } from "../api";

export default function MovieItem({ movie, onWatched, onDelete, disabled }) {
  const id = normalizeId(movie);

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <h3
            className={`text-lg font-semibold ${
              movie.watched ? "text-green-600 line-through" : "text-gray-900"
            }`}
          >
            {movie.movie || "(untitled)"}
          </h3>
          {/* Remove platform section if not supported in backend */}
          <div className="mt-2">
            {movie.watched ? (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                ✓ Watched
              </span>
            ) : (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                📅 To Watch
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <button
            onClick={() => onWatched(id)}
            disabled={disabled || movie.watched}
            className={`px-3 py-1 text-sm rounded-lg transition-colors ${
              movie.watched
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-green-600 text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            } disabled:opacity-50`}
          >
            {movie.watched ? "Watched" : "Mark Watched"}
          </button>
          <button
            onClick={() => onDelete(id)}
            disabled={disabled}
            className="px-3 py-1 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
