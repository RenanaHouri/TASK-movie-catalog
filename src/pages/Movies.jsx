import { Link } from "react-router";
import { movies } from "../data/movies";
import "./Movies.css";


function Movies() {
    return (
        <div className="movies-page">
            <h1>All Movies</h1>

            <ul className="movies-list">
                {movies.map(item => (
                    <li key={item.id}>
                        <Link className="movie-card" to={`/movies/${item.id}`}>
                            <span className="movie-title">{item.title}</span>
                            <span className="movie-meta">{item.year} · {item.genre}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Movies;
