import { useState } from 'react'
import {Link} from 'react-router-dom'
import ProductCard from "../components/ProductCard"
import SearchBar from "../components/SearchBar";
import ProductGrid from '../components/ProductGrid';
import '../css/Home.css'

function Emprendedores(){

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

    const [search, setSearch] = useState("");

    const filteredEmprendedores = emprendedoresList.filter(emp =>
        emp.productName.toLowerCase().includes(search.toLowerCase())
    );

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

    
    
    return (
        <>
        <div className="main">
            <div className="category-header">
                <h1>EMPRENDEDORES</h1>
            </div> 

            {/* SEARCH BAR */}
            <SearchBar 
                value={search}
                onChange={setSearch}
                placeholder="Buscar emprendedor..."
            />

            {/* EMPRENDEDORES */}
            <div className="featured">
                <ProductGrid products={filteredEmprendedores} />
            </div>

            {/* PRODUCTOS DESTACADOS */}
            <div className="featured">
                <h2>NUESTROS PRODUCTOS DESTACADOS</h2>
                <ProductGrid products={featuredProducts} />
            </div>

        </div>
        </>
    )

}

export default Emprendedores