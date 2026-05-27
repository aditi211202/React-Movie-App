import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails, getMovieVideos } from "../services/api";
import { getSimilarMovies } from "../services/api";
import MovieRow from "../component/MovieRow";
import TrailerModal from "../component/TrailerModal";
import { addToWatchlist } from "../utils/Watchlist";

function MovieDetails() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [videoKey, setVideoKey] = useState(null);
    const [similarMovies, setSimilarMovies] = useState([]);

    useEffect(() => {
        getMovieDetails(id).then(res => setMovie(res.data));

        getMovieVideos(id).then(res => {
            const trailer = res.data.results.find(
                vid => vid.type === "Trailer" && vid.site === "YouTube"

            );
            if (trailer) setVideoKey(trailer.key);
        });

        // 🔥 NEW
        getSimilarMovies(id).then(res => {
            setSimilarMovies(res.data.results);
        });

    }, [id]);


    if (!movie) return <h2>Loading...</h2>;

    return (
        <div>
            {/* 🔥 HERO SECTION */}
            < div style={{
                height: "90vh",
                backgroundImage: `linear-gradient(to top, #141414, transparent), 
                url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "flex",
                alignItems: "flex-end",
                padding: "40px",
                color: "white"
            }
            }>
                <div style={{ padding: "20px", maxWidth: "600px" }}>
                    <h1 style={{ fontSize: "3rem" }}>{movie.title}</h1>
                    {/* <p>{movie.overview}</p> */}
                    <p>
                        ⭐ {movie.vote_average} | 📅 {movie.release_date}
                    </p>

                    {/* Buttons */}
                    <div style={{ marginTop: "20px" }}>
                        <button
                            onClick={() => setVideoKey(videoKey)}
                            style={{
                                background: "white",
                                color: "black",
                                padding: "10px 20px",
                                marginRight: "10px",
                                border: "none",
                                fontWeight: "bold"
                            }}
                        >
                            ▶ Play
                        </button>

                        <button
                            onClick={() => addToWatchlist(movie)}
                            style={{
                                background: "gray",
                                color: "white",
                                padding: "10px 20px",
                                border: "none"
                            }}
                        >
                            ❤️ My List
                        </button>
                    </div>
                </div>
            </div>


            {/* 🔥 DETAILS SECTION */}
            <div className="details-section">
                <div className="details-container">

                    {/* LEFT SIDE */}
                    <div className="details-left">
                        <h2>Overview</h2>
                        <p>{movie.overview}</p>
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="details-right">
                        <h3>Details</h3>

                        <div className="info-item">
                            <span>Language:</span>
                            <p>{movie.original_language}</p>
                        </div>

                        <div className="info-item">
                            <span>Popularity:</span>
                            <p>{movie.popularity}</p>
                        </div>

                        <div className="info-item">
                            <span>Rating:</span>
                            <p>⭐ {movie.vote_average}</p>
                        </div>

                        <div className="info-item">
                            <span>Release:</span>
                            <p>{movie.release_date}</p>
                        </div>
                    </div>

                </div>
            </div>

            {/* 🔥 Similar Movies */}
            <div style={{ padding: "20px" }}>
                <MovieRow title="More Like This" movies={similarMovies} />
            </div>
            {/* 🎬 Trailer Modal */}
            <TrailerModal
                videoKey={videoKey}
                onClose={() => setVideoKey(null)}
            />

        </div >


    );
}

export default MovieDetails;