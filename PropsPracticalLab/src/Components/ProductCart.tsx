import type { Product } from "../Type";

type ProductCardProps = {
    product: Product;
    onAddToCart: (id: number) => void;
};

function ProductCard({ product, onAddToCart }: ProductCardProps) {

    return (
        <div>
            <h3>{product.name}</h3>

            <p>Price: ₹{product.price}</p>

            <button onClick={() => onAddToCart(product.id)}>
                Add to Cart
            </button>
        </div>
    );
}

export default ProductCard;