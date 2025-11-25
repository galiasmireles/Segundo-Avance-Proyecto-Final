import ProductCard from "./ProductCard";
import "../css/ProductGrid.css";

function ProductGrid({ products }) {
    if (!products || products.length === 0) {
        return <p>No hay productos para mostrar.</p>;
    }

    return (
        <div className="product-grid">
            {products.map(product => (
                <ProductCard 
                    key={`${product.id}-${product.productName}`} 
                    product={product} 
                />
            ))}
        </div>
    );
}

export default ProductGrid;
