
import { useState } from 'react';
import ProductsService from "../../Services/ProductService";

function UpdateProduct() {
    
    const [id, setId] = useState("");
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");

    const handleUpdate = (e: React.FormEvent<HTMLFormElement>) => {

        e.preventDefault();

        const product = {
            name: name,
            price: Number(price)
        };

        ProductsService.updateProduct(Number(id),product)
            .then(() => {
                alert("Product updated successfully!");

                setId("");
                setName("");
                setPrice("");
            })
            .catch(error => {
                console.error(error);
                alert("Product update failed!");
            });
    };

    return (
        <div>
            <h2>Update Product</h2>

            <form onSubmit={handleUpdate}>

                <div>
                    <input
                        type="number"
                        placeholder="Product ID"
                        value={id}
                        onChange={e => setId(e.target.value)}
                        required
                    />
                </div>

                <br />

                <div>
                    <input
                        type="text"
                        placeholder="Product Name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        required
                    />
                </div>

                <br />

                <div>
                    <input
                        type="number"
                        placeholder="Product Price"
                        value={price}
                        onChange={e => setPrice(e.target.value)}
                        required
                    />
                </div>

                <br />

                <button type="submit">Update Product</button>

            </form>
        </div>
    );
}

export default UpdateProduct;
