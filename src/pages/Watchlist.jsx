import { getWatchlist } from "../utils/Watchlist";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


function Watchlist() {
    // state 
    const [movies, setMovies] = useState([]);


    useEffect(() => {
        setMovies(getWatchlist());
    }, []);

    const removeMovie = (id) => {
        const updated = movies.filter(m => m.id !== id);
        localStorage.setItem("watchlist", JSON.stringify(updated));
        setMovies(updated);
    };


    return (
        <div className="watchlist-page">
            <h1>My Watchlist ❤️</h1>

            <div className="watchlist-grid">
                {movies.map(movie => (
                    <div className="watchlist-card" key={movie.id}>

                        <Link to={`/movie/${movie.id}`}>
                            <img
                                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                                alt={movie.title}
                            />
                        </Link>

                        {/* Hover Overlay */}
                        <div className="overlay">
                            <h4>{movie.title}</h4>
                            <button onClick={() => removeMovie(movie.id)}>
                                ❌ Remove
                            </button>
                        </div>

                    </div>
                ))}
            </div>

            {movies.length === 0 && <p>No movies in watchlist</p>}
        </div>
    );
}

export default Watchlist;