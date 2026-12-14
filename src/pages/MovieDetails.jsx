import { useParams, useNavigate } from "react-router";
import { movies } from "../data/movies";

function MovieDetails() {

    const params=useParams();
    const navigate=useNavigate();

    const movie = movies.find(item => item.id === Number(params.id));
    if (!movie) 
    {
    return <h1>הסרט לא נמצא</h1>;
    }

   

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