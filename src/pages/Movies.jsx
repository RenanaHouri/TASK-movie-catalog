import { Link } from "react-router";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getMovies, createMovie } from "../api";
import "./Movies.css";

function Movies() {

    const [title, setTitle] = useState("");
    const [year, setYear] = useState("");
    const [genre, setGenre] = useState("");

    const queryClient = useQueryClient();

    const { data: movies, isPending, isError } = useQuery({
        queryKey: ["movies"],
        queryFn: getMovies
    });

    const addMovie = useMutation({
        mutationFn: createMovie,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["movies"]
            });
        }
    });

    function handleSubmit(e) {
        e.preventDefault();

        addMovie.mutate({
            title: title,
            year: Number(year),
            genre: genre
        });
    }

    if (isPending) return <h2>Loading...</h2>;
    if (isError) return <h2>Failed to load movies</h2>;

    return (
        <div className="movies-page">
            <h1>All Movies</h1>

            <form onSubmit={handleSubmit}>
                <input
                    placeholder="Title"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Year"
                    value={year}
                    onChange={e => setYear(e.target.value)}
                    required
                />

                <input
                    placeholder="Genre"
                    value={genre}
                    onChange={e => setGenre(e.target.value)}
                    required
                />

                <button type="submit" disabled={addMovie.isPending}>
                    {addMovie.isPending ? "Saving..." : "Add Movie"}
                </button>
            </form>

            <ul className="movies-list">
                {movies.map(item => (
                    <li key={item.id}>
                        <Link className="movie-card" to={`/movies/${item.id}`}>
                            <span className="movie-title">{item.title}</span>
                            <span className="movie-meta">
                                {item.year} · {item.genre}
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Movies;