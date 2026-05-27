import { useState, useEffect } from "react";

const useMovies = (apiFunc, query = "") => {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        apiFunc(query).then(res => setMovies(res.data.results));
    }, [apiFunc, query]);

    return movies;
};

export default useMovies;