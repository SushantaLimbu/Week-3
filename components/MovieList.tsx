import React, { useState } from 'react';
import { useMovieStore } from '../store/useMovieStore';


export function MovieList() {
  // Global state from Zustand store
  const movies = useMovieStore((state) => state.movies);
  const toggleWatched = useMovieStore((state) => state.toggleWatched);

  // Local state for the active filter (lives only in this component)
  const [filterType, setFilterType] = useState<'all' | 'watched' | 'unwatched'>('all');

  // FILTERING LOGIC: Decide which movies to show based on local filter state
  let filteredMovies;
  if (filterType === 'watched') {
    filteredMovies = movies.filter((m) => m.watched);
  } else if (filterType === 'unwatched') {
    filteredMovies = movies.filter((m) => !m.watched);
  } else {
    filteredMovies = movies; // 'all' — show everything
  }

  return (
    <div className="mt-8 p-6 max-w-md">
      <h1 className="text-2xl font-bold mb-4">Movie library</h1>

      {/* Filter buttons */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setFilterType('all')}
          className={`px-3 py-1 rounded border ${
            filterType === 'all' ? 'bg-zinc-800 text-white' : 'bg-white'
          }`}
        >
          All movies
        </button>
        <button
          onClick={() => setFilterType('watched')}
          className={`px-3 py-1 rounded border ${
            filterType === 'watched' ? 'bg-zinc-800 text-white' : 'bg-white'
          }`}
        >
          Watched movies
        </button>
        <button
          onClick={() => setFilterType('unwatched')}
          className={`px-3 py-1 rounded border ${
            filterType === 'unwatched' ? 'bg-zinc-800 text-white' : 'bg-white'
          }`}
        >
          Unwatched
        </button>
      </div>

      {/* Movie list */}
      <ul className="space-y-2">
        {filteredMovies.map((movie) => (
          <li key={movie.id} className="flex items-center gap-3 p-2 border rounded bg-white">
            <span className="flex-1 font-medium">
              {movie.title}
              {movie.watched ? ' ✅' : ' ⏳'}
            </span>
            <span className="text-sm text-gray-500">
              {movie.watched ? 'Watched' : 'Unwatched'}
            </span>
            <button
              onClick={() => toggleWatched(movie.id)}
              className="px-3 py-1 bg-gray-100 hover:bg-gray-200 font-semibold rounded transition-colors"
            >
              Change state
            </button>
          </li>
        ))}

        {filteredMovies.length === 0 && (
          <li className="text-gray-400 italic">No movies in this category.</li>
        )}
      </ul>
    </div>
  );
}
