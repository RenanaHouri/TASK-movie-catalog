import { useParams, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getMovie } from "../api";

function MovieDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const { data: movie, isPending, isError } = useQuery({
        queryKey: ["movies", id],
        queryFn: () => getMovie(id)
    });

    if (isPending) return <h2>Loading...</h2>;

    if (isError) return <h1>הסרט לא נמצא</h1>;

    return (
        <div>
            <h1>{movie.title}</h1>
            <p>Year: {movie.year}</p>
            <p>Genre: {movie.genre}</p>

            <button onClick={() => navigate(-1)}>
                Back
            </button>
        </div>
    );
}

export default MovieDetails;