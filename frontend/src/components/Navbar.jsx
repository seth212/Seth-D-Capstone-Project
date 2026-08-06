import { Link } from "react-router"
export default function Navbar() {

    return (
      <>
        <h1>Fleet</h1>
        <Link to="/">Dashboard </Link>
        <Link to="/assets">Assets </Link>
        <Link to="/add-asset">Add Asset</Link>
      </>
    );
}