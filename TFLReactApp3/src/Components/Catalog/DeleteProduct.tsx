import { useState } from "react";
import ProductsService from "../../Services/ProductService";

function DeleteProduct() {

    const [id, setId] = useState<number>(0);

    const handleDelete = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        ProductsService.deleteProduct(id)
            .then(success => {
                if (success) {
                    alert("Product deleted successfully");
                    setId(0);
                } else {
                    alert("Product deletion failed");
                }
            });
    };

    return (
        <div>
            <h2>Delete Product</h2>

            <form onSubmit={handleDelete}>
                <input
                    type="number"
                    placeholder="Enter Product ID"
                    value={id || ""}
                    onChange={e => setId(Number(e.target.value))}
                    required
                />

                <button type="submit">Delete Product</button>
            </form>
        </div>
    );
}

export default DeleteProduct;