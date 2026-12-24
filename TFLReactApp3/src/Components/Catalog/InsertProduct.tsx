import { useState } from "react";
import ProductsService from "../../Services/ProductService";

function InsertProduct() {

    const [name, setName] = useState("");
    const [quantity, setQuantity] = useState<number>();
    const [price, setPrice] = useState<number>();

    const handleInsert = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const product = {
            name: name,
            quantity: quantity,
            price: price
        };

        ProductsService.insertProduct(product)
            .then(() => {
                alert("Product inserted successfully");
                setName("");
                setQuantity(0);
                setPrice(0);
            })
            .catch(error => console.error(error));
    };

    return (
        <div>
            <h2>Insert Product</h2>

            <form onSubmit={handleInsert}>
                <input
                    type="text"
                    placeholder="Product Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Quantity"
                    value={quantity}
                    onChange={e => setQuantity(Number(e.target.value))}
                    required
                />

                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={e => setPrice(Number(e.target.value))}
                    required
                />

                <button type="submit">Insert</button>
            </form>
        </div>
    );
}

export default InsertProduct;