import "../css/NavBar.css";
import { Link, useLocation } from "react-router-dom";

function NavBar() {
    const { pathname } = useLocation();

    // Cambia dinámicamente según la ruta
    let title = "CATÁLOGO DE PRODUCTOS";
    let heroImg = "/fotos/header-imagen.svg";

    if (pathname === "/alimentos") {
        title = "";
        heroImg = "/fotos/header-imagen.svg";
    }

    if (pathname === "/emprendedores") {
        title = "";
        heroImg = "/fotos/header-emprendedores.jpg";
    }

    return (
        <div 
            className="hero" 
            style={{ backgroundImage: `url(${heroImg})` }}
        >
            <nav className="navbar">
                <div className="logo">
                    <Link to="/">
                        <img src="/fotos/logo.svg" alt="Logo" />
                    </Link>
                </div>

                <div className="nav-menu">
                    
                    {/* SOLO CATÁLOGO navega */}
                    <Link to="/" className="nav-link">Catálogo</Link>

                    <span> | </span>

                    {/* Mercadito y Contacto NO navegan */}
                    <span className="nav-link disabled">Mercadito</span>

                    <span> | </span>

                    <span className="nav-link disabled">Contacto</span>
                </div>
            </nav>

            <h1>{title}</h1>
        </div>
    );
}

export default NavBar;