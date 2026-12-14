import { NavLink } from "react-router";
import { useAuth } from "../auth";
import "./Navbar.css";

function Navbar() {
    const { user, logout } = useAuth();
    return (
        <nav>
            <NavLink to="/">Home</NavLink>
            {user ? (
                <>
                    <NavLink to="/movies">Movies</NavLink>
                    <span>Hello, {user}</span>
                    <button onClick={logout}>Logout</button>
                </>
            ) : (<NavLink to="/login">Login</NavLink> )}
        </nav>
    );
}

export default Navbar;