import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import DefaultLayout from "./layouts/DefaultLayout";
import HomePage from "./pages/HomePage";
import BoxDetailsPage from "./pages/BoxDetailsPage";
import AllBoxes from "./pages/AllBoxes";
import NotFound from "./pages/NotFound";
import CheckOutPage from "./pages/CheckOutPage";
import CartPage from "./pages/CartPage";
import { CartProvider } from "./contexts/CartContext";
import { WishlistProvider } from "./contexts/WishlistContext";
import OrderConfirmationPage from "./pages/OrderConfirmationPage"

import RecipeNotFound from "./pages/RecipeNotFound"

import WishlistPage from "./pages/WishlistPage"

export default function App() {
  const [search, setSearch] = useState("");
  return (
    <>


      <CartProvider>
        <WishlistProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<DefaultLayout search={search} setSearch={setSearch} />}>
                <Route index element={<HomePage />} />
                <Route path="/boxes/:slug" element={<BoxDetailsPage />} />
                <Route path="/boxes" element={<AllBoxes />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/cart/checkout" element={<CheckOutPage />} />
                <Route path="/cart/checkout/order-result" element={<OrderConfirmationPage />} />
                <Route path="/not-found" element={<RecipeNotFound />}></Route>
                <Route path="/wishlist" element={<WishlistPage />}></Route>
              </Route>
              <Route path="/*" element={<NotFound />} />

            </Routes>
          </BrowserRouter>
        </WishlistProvider>
      </CartProvider>

    </>
  );
}
