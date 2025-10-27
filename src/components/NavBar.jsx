import { Link } from "react-router-dom";
import './nav.css';


function NavBar() {
  return (
    <nav>
      <Link to="/">Inicio</Link> |{" "}
      <Link to="/category/ropa">Ropa</Link> |{" "}
      <Link to="/category/calzado">Calzado</Link>
    </nav>
  );
}

export default NavBar;
