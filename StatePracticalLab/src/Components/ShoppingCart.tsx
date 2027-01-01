import { useState } from "react";

function ShoppingCart() {

  const [quantity, setQuantity] = useState(1);

  const price = 500;
  const total = price * quantity;

  return (
    <div>
      <h2>Laptop</h2>
      <p>Price: ₹{price}</p>
      <button onClick={() => setQuantity(q => Math.max(0, q - 1))}> -</button>
      <span> Quantity: {quantity} </span>
      <button onClick={() => setQuantity(q => q + 1)} > + </button>

      <h3>Total: ₹{total}</h3>
    </div>
  );
}

export default ShoppingCart;