import { Link } from "react-router-dom";
import logo from "../assets/logo.jpeg";

function Navbar() {
  return (
    <nav className="navbar">
      <img src={logo} alt="Cryptoholic" className="nav-logo" />

      <div className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/portfolio">Portfolio</Link>
        <Link to="/history">History</Link>
      </div>
    </nav>
  );
}

export default Navbar;