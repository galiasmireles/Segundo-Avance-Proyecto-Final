import { useState } from 'react'
import {Link} from 'react-router-dom'
import ProductCard from "../components/ProductCard"
import SearchBar from "../components/SearchBar";
import ProductGrid from '../components/ProductGrid';
import '../css/Home.css'

function Home(){
    const [count, setCount] = useState(0)

    /*const products = [
        {id:2, productName:"lorem", emprendedor:"lorem", description: "lorem", price: "lorem"},
    ]*/

    const emprendedoresList = [
        {
            id: 1,
            productName: "Dulces Finos Victoria",
            cat: "Alimentos",
            description: "Repostería tradicional y dulces típicos.",
            price: "",   // Los emprendedores no tienen precio → vacío
            image: "/fotos/dulces_victoria.png"
        },
        {
            id: 2,
            productName: "Los Cavazos",
            cat: "Alimentos",
            description: "Salsas artesanales hechas en NL.",
            price: "",
            image: "/fotos/loscavazos.jpg"
        },
        {
            id: 3,
            productName: "Abellamia",
            cat: "Alimentos",
            description: "Miel natural y productos derivados.",
            price: "",
            image: "/fotos/abellamialogo.jpg"
        }
    ];

    const alimentosProducts = [
        {
            id: 1,
            productName: "Licor de manzana",
            emprendedor: "Del Huerto de Santiago",
            description: "750ml de licor artesanal de manzana de Santiago, Nuevo León.",
            price: "$300",
            image: "/fotos/p1.jpg"
        },
        {
            id: 2,
            productName: "Chimichurri",
            emprendedor: "Somos Sabores",
            description: "235ml de Chimichurri artesanal.",
            price: "$150",
            image: "/fotos/p2.jpg"
        },
        {
            id: 3,
            productName: "Salsa Cambray",
            emprendedor: "Los Cavazos",
            description: "355ml de salsa casera Cambray.",
            price: "$90",
            image: "/fotos/p3.jpg"
        },
        {
            id: 4,
            productName: "Mermelada Artesanal de Calabaza y Nuez",
            emprendedor: "MASEDI de la cosecha a tu mesa",
            description: "Mermelada artesanal hecha con calabaza y nuez.",
            price: "$200",
            image: "/fotos/p4.jpg"
        },
        {
            id: 5,
            productName: "Sazonadores Grill Kong",
            emprendedor: "Grill Kong",
            description: "Sazonadores de 290gr elaborados por Grill Kong.",
            price: "$90",
            image: "/fotos/p5.jpg"
        }
    ];

    const featuredProducts = [
        {
            id: 1,
            productName: "Canasta 1",
            emprendedor: "Varios",
            description: [
                "Chimichurri, Somos Sabores: $65",
                "Licor de Manzana, Del Huerto: $150",
                "Miel, Abellamia: $79",
                "Salsa Cambray, Los Cavazos: $60",
                "Salsa Macha, Chilito Pikin: $75"
            ],
            price: "$429",
            image: "/fotos/canasta1.jpg"
        },
        {
            id: 2,
            productName: "Canasta 2",
            emprendedor: "Varios",
            description: [
                "Salsa Verde Cremosa, La Compita: $55",
                "Rollo de Guayaba, Dulces Finos Victoria: $100",
                "Cacao Garapiñado, Olartesanal: $50",
                "Miel De Abeja, De La Monita: $180",
                "Mermelada Artesanal, Calabaza & Nuez: $120"
            ],
            price: "$505",
            image: "/fotos/canasta2.jpg"
        },
        {
            id: 3,
            productName: "Canasta 3",
            emprendedor: "Varios",
            description: [
                "La Mashi Salsa, Chilito Pikin $75",
                "Estuche 3 Mini Botellas, Linaje De Perro $300",
                "7 Azahares Té, Manos Nativas $50",
                "Salsa De Jamaica Con Morita, Somos Sabores $65",
                "Cacao Garapiñado, Olartesanal $50"
            ],
            price: "$540",
            image: "/fotos/canasta3.jpg"
        },
        {
            id: 4,
            productName: "Canasta 4",
            emprendedor: "Varios",
            description: [
                "Salsa Verde Cremosa, La Compita $55",
                "Sazonadores, Grill Kong $190",
                "Salsa Macha, Pikabite $120",
                "Glorias, Dulces Finos Victoria $130"
            ],
            price: "$495",
            image: "/fotos/canasta4.jpg"
        }
    ];

    const [search, setSearch] = useState("");
    const allData = [...emprendedoresList, ...featuredProducts, ...alimentosProducts];

    const filteredALL = allData.filter(prod => {
    const q = (search || "").toLowerCase().trim();
    if (!q) return false;

    const text = `
      ${prod.productName || ""}
      ${prod.emprendedor || ""}
      ${prod.cat || ""}
      ${Array.isArray(prod.description) ? prod.description.join(" ") : prod.description || ""}
    `.toLowerCase();

    return text.includes(q);
  });


    return ( 

        <>
        <div className="main">
            <p>A través de este programa gratuito impulsamos a emprendedores y empresas locales, otorgándoles el sello distintivo de "Hecho en Nuevo León" que certifica la calidad y el origen de sus productos. Este reconocimiento permite a los negocios acceder a nuevas oportunidades de comercialización y fortalecer su presencia en el mercado.</p>

        <div className="categories">
            <h2>¿Qué deseas ver hoy?</h2>

            <div className="category-buttons">
                    <button><Link to="/emprendedores">Emprendedores</Link></button>
                    <button><Link to="/alimentos">Alimentos</Link></button>
                    <button><Link to="/">Servicios</Link></button>
                    <button><Link to="/">Artesanías</Link></button>
                    <button><Link to="/">Ropa</Link></button>
            </div>

            {/* SEARCH BAR */}
            <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Buscar producto o emprendedor..."
            />

            {search && (
                <div className="featured">
                    <h2>Resultados</h2>
                    <div className="product-grid">
                    {filteredALL.length > 0 ? (
                        filteredALL.map(product => (
                        <ProductCard key={`${product.id}-${product.productName}`} product={product} />
                        ))
                    ) : (
                        <p className="no-results">No se encontraron resultados.</p>
                    )}
                    </div>
                </div>
            )}
        </div>
             
        <div className="featured">
            <h2>NUESTROS PRODUCTOS DESTACADOS</h2>

            <ProductGrid products={featuredProducts} />
        </div>
    </div>
    </>
    )
}

export default Home