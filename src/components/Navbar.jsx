// navigate the all files  Day 18 Task

import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav style={{ padding: "15px", background: "#d6b72cff", color: "#000" }}>
            <Link to="/" style={{ marginRight: "20px", color: "blue", fontSize: "20px" }}>Home</Link>
            <Link to="/users" style={{ marginRight: "20px", color: "blue", fontSize: "20px" }}>Users</Link>
            <Link to="/create" style={{ marginRight: "20px", color: "blue", fontSize: "20px" }}>Create User</Link>
        </nav>
    );
};

export default Navbar;
