
import { useEffect, useState } from 'react';
import ProductsService from "../../Services/ProductService";
import { BrowserRouter, Link } from 'react-router-dom';

//Directly calling rest api from component

/*function ProductList() {
  const [products, setProducts]=useState([]);
  //fetch rest api data
  useEffect(()=>{
    fetch("http://localhost:5124/products")
    .then(response=>{
        return response.json();
    }).then(data=>{
      setProducts(data);
    })
  },[]);

  return (
    <>
    <div>
        <h2>App Products from REST API</h2>
         <p> count= {products.length}</p>
        {products.map(product => (<p>{product.name}</p>))}
    </div>
    </>
  )
}
*/



//calling rest api outside of component with the help of  ProductService

function ProductList() {
  const [products, setProducts]=useState([]);
  //fetch rest api data

  useEffect(()=>{
      ProductsService.getAllProducts().then(data=>{
      setProducts(data);
    })
  },[]);

  return (
    <>
    <div>
      <br/>
        <h2>Get All Products</h2>
         <p> count= {products.length}</p>
        {products.map(product => (<p>{product.name}</p>))}
        <br/>
    </div>
          <h2>Insert Product</h2>
          
            <Link to="/insert-product">
                <button type="button">Insert Product</button>
            </Link>
            <br/>
            <h2>Update Products</h2>

            <Link to="/update-product">
                <button type="button">Update Product</button>
            </Link>
            <br/>

            <h2>Delete Products</h2>
                        <Link to="/delete-product">
                <button type="button">delete Product</button>
            </Link>
            

    </>
  )
}

export default ProductList;