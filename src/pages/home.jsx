
import Header from "../components/header.jsx";
import Footer from "../components/Footer.jsx";
import ProductPage from "./client/productPage.jsx";
import ProductOverview from "./client/productOverview.jsx";
import { Route, Routes } from "react-router-dom";
import CartPage from "./client/cart.jsx";
import CheckoutPage from "./client/checkOut.jsx";
import SearchProductPage from "./client/searchProducts.jsx";
import HomeContent from "./client/homeContent.jsx";
import AboutPage from "./client/aboutPage.jsx";
import ContactPage from "./client/contactPage.jsx";
import MyOrdersPage from "./client/myOrders.jsx";
import MyProfilePage from "./client/myProfile.jsx";

export default function HomePage() {

    return (

        <div className="w-full min-h-screen bg-primary flex flex-col">

            <Header />

            <main className="w-full flex-1">

                <Routes>

                    <Route path="/" element={<HomeContent />} />

                    <Route path="/products" element={<ProductPage />} />

                    <Route path="/search" element={<SearchProductPage />} />

                    <Route path="/about" element={<AboutPage />} />

                    <Route path="/contact" element={<ContactPage />} />

                    <Route path="/cart" element={<CartPage />} />

                    <Route path="/checkout" element={<CheckoutPage />} />

                    <Route path="/overview/:id" element={<ProductOverview />} />

                    <Route path="/my-orders" element={<MyOrdersPage />} />

                    <Route path="/my-profile" element={<MyProfilePage />} />

                    <Route path="/*" element={<h1>404 not found</h1>} />

                </Routes>

            </main>

            <Footer />

        </div>

    );

}
