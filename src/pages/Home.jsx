import { Link } from "react-router";

function Home() {
    return (
        <div>
            <h1>Welcome Movie Catalog</h1>

            {<Link className="movie" to={"/movies"}>View All Movies</Link>}
        </div>
    );
}

export default Home;