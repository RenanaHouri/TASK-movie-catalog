const BASE_URL = "http://localhost:3001";

export async function getMovies() {
    const res = await fetch(`${BASE_URL}/movies`);

    if (!res.ok) {
        throw new Error("Failed to load movies");
    }

    return res.json();
}

export async function getMovie(id) {
    const res = await fetch(`${BASE_URL}/movies/${id}`);

    if (!res.ok) {
        throw new Error("Movie not found");
    }

    return res.json();
}

export async function createMovie(movie) {
    const res = await fetch(`${BASE_URL}/movies`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(movie)
    });

    if (!res.ok) {
        throw new Error("Failed to save movie");
    }

    return res.json();
}