import { Link } from "react-router-dom";

function MovieCard({ movie }) {
    return (
        <div style={{ width: "150px", margin: "10px", marginRight: "35px", transition: "transform 0.3s" }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        >
            <Link to={`/movie/${movie.id}`}>
                <img
                    src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                    alt={movie.title}
                />
            </Link>
        </div>
    );
}

export default MovieCard;
