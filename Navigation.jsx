import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navigation() {
    const { token, role, logout } = useAuth();

    return (
        <nav className="navigation">
            <Link to="/">Login</Link>

            {token && (
                <>
                    <Link to="/classes">Classes</Link>
                    <Link to="/my-bookings">My Bookings</Link>

                    {role === "admin" && (
                        <Link to="/admin">Admin</Link>
                    )}

                    <button onClick={logout}>
                        Logout
                    </button>
                </>
            )}
        </nav>
    );
}

export default Navigation;