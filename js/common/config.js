
const TMDB_CONFIG = {
    posterUrl: "https://image.tmdb.org/t/p/"
};

const tmdbFetch = (url) => {

    const parsedUrl = new URL(url);

    if (parsedUrl.origin !== "https://api.themoviedb.org") {
        throw new Error("Invalid TMDB URL");
    }

    const endpoint = parsedUrl.pathname + parsedUrl.search;

    return fetch(
        `/api/tmdb?endpoint=${encodeURIComponent(endpoint)}`
    );
};
