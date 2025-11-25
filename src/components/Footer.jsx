import "../css/footer.css"
import {Link} from 'react-router-dom'

function Footer(){
    return(
        <>
            <div className="footer">
                <div className="footer-content">
                    <div className="footer-logo">
                        <img src="/fotos/logo.svg" alt="Hecho en Nuevo León"/>
                        <img src="/fotos/economiaNL.svg" alt="Economía de Nuevo León"/>
                    </div>

                    <div className="footer-columns"> 
                        <div>
                            <h4>Categorías</h4>
                            <ul>
                                <li><Link to="/emprendedores" className="nav-link">Emprendedores</Link></li>
                                <li><Link to="/alimentos" className="nav-link">Alimentos</Link></li>
                                <li><Link to="/servicios" className="nav-link">Servicios</Link></li>
                                <li><Link to="/artesanias" className="nav-link">Artesanías</Link></li>
                                <li><Link to="/ropa" className="nav-link">Ropa</Link></li>
                            </ul>
                        </div>
                    </div>

                </div>

                <div className="social">
                    <p>Mantente informado: </p>
                    <div className="icons">
                        <img src="/fotos/facebook.svg" alt="Facebook"/>
                        <img src="/fotos/instagram.svg" alt="Instagram"/>
                        <img src="/fotos/X.svg" alt="X"/>
                        <img src="/fotos/youtube.svg" alt="YouTube"/>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer