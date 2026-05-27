import { Link } from "react-router-dom";

function Navbar() {
    return (
        <div style={{
            background: "black",
            padding: "15px",
            display: "flex",
            justifyContent: "space-between"
        }}>
            <h2 style={{ color: "red" }}>MOVIEFLIX</h2>

            <div>
                {/* <Link to="/" style={{ color: "white", marginRight: "15px" }}>Home</Link> */}
                <Link to="/watchlist" style={{ color: "white" }}>Watchlist</Link>
            </div>
        </div>
    );
}

export default Navbar;