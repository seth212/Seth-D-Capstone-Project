import { NavLink, Link } from "react-router";
export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        Fleet
      </Link>
      <div className="nav-links" >
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/assets"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Assets
        </NavLink>
        <NavLink
          to="/add-asset"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Add Asset
        </NavLink>
      </div>
    </nav>
  );
}
