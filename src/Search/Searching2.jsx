import React, { useState, useEffect } from "react";
import axios from "axios";

const MovieSearch = () => {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [totalMovies, setTotalMovies] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [sort, setSort] = useState("rating");

  const genreOptions = [
    "Action",
    "Drama",
    "Crime",
    "Adventure",
    "Thriller",
    "Sci-fi",
    "Music",
    "Family",
    "All",
  ];

  const fetchMovies = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/medicines/medicines", {
        params: {
        
        },
      });

      console.log("response ",res )

      setMovies(res.data.moviessort);
      console.log("the movies witch is stored in database is.... ",res.data.moviessort.name)
      setGenres(res.data.genres);
      setTotalMovies(res.data.total);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  useEffect(() => {
    fetchMovies();
    console.log("page loaded while app is started ....");
  }, [page, limit, search, genre, sort]);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    console.log("change value",search)
    setPage(1); 
  };

  const handleGenreChange = (e) => {
    setGenre(e.target.value);
    setPage(1); 
  };

  const handleSortChange = (e) => {
    setSort(e.target.value);
    setPage(1); 
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > Math.ceil(totalMovies / limit)) return;
    setPage(newPage);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-6">Movie Search</h1>

      <div className="mb-4">
        <input
          type="text"
          value={search}
          onChange={handleSearchChange}
          placeholder="Search for movies..."
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex space-x-4 mb-6">

        <select
          onChange={handleGenreChange}
          value={genre}
          className="p-3 border border-gray-300 rounded-lg shadow-sm w-full sm:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {genreOptions.map((g, index) => (
            <option key={index} value={g}>
              {g}
            </option>
          ))}
        </select>


        <select
          onChange={handleSortChange}
          value={sort}
          className="p-3 border border-gray-300 rounded-lg shadow-sm w-full sm:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="rating">Rating</option>
          <option value="name">Name</option>
        </select>
      </div>


      <div className="justify-center">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <div key={movie._id} className="bg-white p-4 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold">{movie.name}</h3>
              <p className="text-gray-700">{movie.genre.join(", ")}</p>
              <p className="mt-2 text-gray-500">Rating: {movie.rating}</p>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No movies found.
          </p>
        )}
      </div>


      <div className="flex justify-center items-center space-x-4 mt-6">
        <button
          onClick={() => handlePageChange(page - 1)}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow-sm hover:bg-blue-600"
        >
          Previous
        </button>
        <span className="text-lg">
          Page {page} of {Math.ceil(totalMovies / limit)}
        </span>
        <button
          onClick={() => handlePageChange(page + 1)}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow-sm hover:bg-blue-600"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default MovieSearch;
