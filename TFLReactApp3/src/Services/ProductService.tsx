class ProductsService {

    getAllProducts(): Promise<[]>{
        return fetch("http://localhost:5124/products")
            .then(response => {
                return response.json();});
    }

    insertProduct(): Promise<boolean> {

    const product = {
        name: "Lili",
        quantity: 20,
        price: 55000
    };

    const payload = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product)
    };

    return fetch("http://localhost:5124/products", payload)
        .then(response => {
            if (!response.ok) {
                throw new Error("Product insertion failed");
            }

            return response.json();
        })
        .then(data => {
            console.log("Product Added:", data);
            return true;
        })
        .catch(error => {
            console.error(error);
            return false;
        });
}
// PUT: Update Product
    updateProduct(): Promise<boolean> {

        const product = {name: "HP Laptop",price: 60000};

        const payload = {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(product)
        };

        return fetch("http://localhost:5124/products/1", payload)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Product update failed");
                }

                return response.json();
            })
            .then(data => {
                console.log("Product Updated:", data);
                return true;
            })
            .catch(error => {
                console.error(error);
                return false;
            });
    }
    deleteProduct(id: number): Promise<boolean> {

        return fetch(`http://localhost:5124/products/${id}`, {
            method: "DELETE"
        })
        .then(response => {
            if (!response.ok) {
                throw new Error("Product deletion failed");
            }

            return true;
        })
        .catch(error => {
            console.error(error);
            return false;
        });
    }
}

export default new ProductsService();