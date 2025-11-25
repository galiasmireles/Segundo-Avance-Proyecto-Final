import "../css/ProductCard.css";

function ProductCard({ product }) {

    // Detecta el nombre correcto de la imagen
    const imageSrc = product.image || product.img;

    // Detecta si la descripción es texto o lista
    const renderDescription = () => {
        if (Array.isArray(product.description)) {
            return (
                <ul className="description">
                    {product.description.map((item, i) => (
                        <li key={i}>{item}</li>
                    ))}
                </ul>
            );
        }

        return <div className="description">{product.description}</div>;
    };

    return (
        <div className="product">
            <img src={imageSrc} alt={product.productName} />

            <div className="product-overlay">
                <div className="product-description">
                    <h3>{product.productName}</h3>

                    {product.emprendedor && (
                        <div className="seller">por {product.emprendedor}</div>
                    )}

                    {product.cat && (
                        <div className="cat"> {product.cat}</div>
                    )}

                    {renderDescription()}

                    <div className="price">{product.price}</div>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;

// import "../css/ProductCard.css"

// function ProductCard({product}){
//     return <div className="product">
//             <img src={product.img} alt={product.productName} />
//             <div className="product-overlay">

//         <div className="product-description">
//             <h3>{product.productName}</h3>
//             <div className="seller">{product.emprendedor}</div>
//             <div className="description">{product.description}</div>
//             <div className="price">{product.price}</div>
//         </div>
//         </div>
//     </div>

// }

// export default ProductCard