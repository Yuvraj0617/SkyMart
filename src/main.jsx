import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { BrowserRouter } from "react-router";
import { ToastContainer } from "react-toastify";
import { ProductProvider } from "./Context/Product.jsx"
import { AuthProvider } from "./Context/Auth.jsx";
import { CartProvider } from "./Context/Cart.jsx";
import App from "./App.jsx";


createRoot(document.getElementById("root")).render(

  <AuthProvider>
    <CartProvider>
      <ProductProvider>
        <BrowserRouter>
          <App />
          <ToastContainer />
        </BrowserRouter>
      </ProductProvider>
    </CartProvider>
  </AuthProvider>,
);
