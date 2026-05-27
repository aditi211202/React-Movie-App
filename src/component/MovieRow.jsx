import MovieCard from "./MoviesCard";
function MovieRow({ title, movies }) {

    return (
        <div style={{ margin: "20px" }}>
            <h2 style={{ marginBottom: "10px" }}>{title}</h2>

            <div style={{
                display: "flex",
                overflowX: "scroll",
                gap: "10px"
            }}>
                {movies.map(movie => (
                    <div key={movie.id}>
                        <MovieCard movie={movie} />
                        {/* <img
                            src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                            alt={movie.title}
                            style={{
                                borderRadius: "8px",
                                transition: "0.3s"
                            }}
                            onMouseEnter={e => e.target.style.transform = "scale(1.1)"}
                            onMouseLeave={e => e.target.style.transform = "scale(1)"}
                        /> */}


                    </div>
                ))}
            </div>
        </div>
    );
}

export default MovieRow;

// import MovieCard from "../component/MoviesCard";
// import { getSimilarMovies } from "../services/api";

// function MovieRow({ title, movies }) {

//     return (
//         <div style={{ margin: "20px" }}>
//             <h2 style={{ marginBottom: "10px" }}>{title}</h2>

//             <div style={{
//                 display: "flex",
//                 overflowX: "scroll",
//                  gap: "10px"
//             }}>
//                 {movies.map(movie => (
//                     <MovieCard key={movie.id} movie={movie} />
//                 ))}
//             </div>
//         </div>
//     );
// }

// export default MovieRow;