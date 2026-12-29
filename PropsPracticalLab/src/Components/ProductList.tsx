import type { Product } from "../Type";
import ProductCard from "./ProductCart";

function ProductList() {

    const products: Product[] = [
        { id: 1, name: "Laptop", price: 55000 },
        { id: 2, name: "Mobile", price: 25000 },
        { id: 3, name: "Keyboard", price: 1500 }
    ];

    const handleAddToCart = (id: number) => {
        alert(`Product ${id} added to cart`);};

    return (
        <>
            <h2>Product Catalog</h2>

            {products.map(product => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                />
            ))}
        </>
    );
}

export default ProductList;