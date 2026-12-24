import { Navigate, Route, Routes } from 'react-router-dom';
import Login from './Components/Auth/Login';
import Register from './Components/Auth/Register';
import Counter from './Components/Catalog/Counter';
import ProductList from './Components/Catalog/ProductsList';
import InsertProduct from './Components/Catalog/InsertProduct';
import UpdateProduct from './Components/Catalog/UpdateProduct';
import DeleteProduct from './Components/Catalog/DeleteProduct';
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login/>} />
      <Route path="/register" element={<Register />} />
      <Route path="/counter" element={<Counter />} />
      <Route path="/products" element={<ProductList/>}/>
      <Route path="/insert-product" element={<InsertProduct />} />
      <Route path="/update-product" element={<UpdateProduct />} />
      <Route path="/delete-product" element={<DeleteProduct />} />
    </Routes>
  );
}

export default AppRoutes;