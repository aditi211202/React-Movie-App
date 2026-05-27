export const addToWatchlist = (movie) => {
    let list = JSON.parse(localStorage.getItem("watchlist")) || [];
    list.push(movie);
    localStorage.setItem("watchlist", JSON.stringify(list));
};

export const getWatchlist = () => {
    return JSON.parse(localStorage.getItem("watchlist")) || [];
};