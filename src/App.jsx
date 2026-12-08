
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

// Layout
import MainLayout from "./layouts/MainLayout";

// Pages
import Home from "./pages/Home";
// import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
// import Category from "./pages/Category";
// import Cart from "./pages/Cart";
// import Checkout from "./pages/Checkout";
// import Wishlist from "./pages/Wishlist";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Main Layout */}
        <Route element={<MainLayout />}>

          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Shop */}
          {/* <Route path="/shop" element={<Shop />} /> */}

          {/* Dynamic Product Route */}
          <Route
            path="/product/:slug"
            element={<ProductDetails />}
          />

          {/* Dynamic Category Route */}
          {/* <Route
            path="/category/:categorySlug"
            element={<Category />}
          /> */}

          {/* Cart */}
          {/* <Route path="/cart" element={<Cart />} /> */}

          {/* Checkout */}
          {/* <Route path="/checkout" element={<Checkout />} /> */}

          {/* Wishlist */}
          {/* <Route path="/wishlist" element={<Wishlist />} /> */}

          {/* Authentication */}
          {/* <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} /> */}

        </Route>

        {/* 404 */}
        {/* <Route path="*" element={<NotFound />} /> */}

      </Routes>
    </BrowserRouter>
  );
}

export default App;
