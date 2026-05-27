function Banner({ movie }) {
    if (!movie) return null;

    return (
        <div style={{
            height: "400px",
            backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
            backgroundSize: "cover",
            display: "flex",
            alignItems: "center",
            padding: "20px"
        }}>
            <div>
                <h1>{movie.title}</h1>
                <p style={{ maxWidth: "500px" }}>{movie.overview}</p>
            </div>
        </div>
    );
}

export default Banner;