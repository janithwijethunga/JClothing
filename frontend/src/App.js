import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Components/Layout/Layout";
import ShopPage from "./Pages/ShopPage";
import Shopcategory from "./Pages/Shopcategory";
import Product from "./Pages/Product";
import Cart from "./Pages/Cart";
import Loginsignup from "./Pages/Loginsignup";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<ShopPage />} />
          <Route path="/mens" element={<Shopcategory category="men" />} />
          <Route path="/womens" element={<Shopcategory category="women" />} />
          <Route path="/kids" element={<Shopcategory category="kid" />} />
          <Route path="/product/:productId" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Loginsignup />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
