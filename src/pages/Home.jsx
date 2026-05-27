import { useState, useEffect } from "react";
import { getTrending, searchMovies } from "../services/api";
import MovieCard from "../component/MoviesCard";
import Navbar from "../component/Navbar";
import Banner from "../component/Banner";
import MovieRow from "../component/MovieRow";

function Home() {
    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);

    useEffect(() => {
        const fetchData = async () => {
            const res = search
                ? await searchMovies(search)
                : await getTrending(page);

            setMovies(res.data.results);
        };

        fetchData();
    }, [search, page]);

    return (
        <div style={{ padding: "20px" }}>
            {/* <h1>🎬 Movie App</h1> */}
            <Navbar />

            <input
                placeholder="Search..."
                onChange={(e) => setSearch(e.target.value)}
            />
            
            {/* Banner */}
            <Banner movie={movies[0]} />

            {/* Rows */}
            <MovieRow title="Trending" movies={movies} />
            <MovieRow title="Top Picks" movies={movies.slice(5)} />



            <div style={{ display: "flex", flexWrap: "wrap" }}>
                {movies.map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>

            <button onClick={() => setPage(page + 1)}>Next</button>
        </div>
    );
}

export default Home;