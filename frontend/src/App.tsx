/** -------------------------MODULES------------------------- **/
import React from "react";
import { Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { DropProvider } from "./context/DropContext";
import { LoadingProvider } from "./context/LoadingContext";
import { NotificationProvider } from "./context/NotificationContext";

/** -------------------------COMPONENTS------------------------- **/
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ContactPage from "./pages/ContactPage";
import AboutPage from "./pages/AboutPage";
import ShopPage from "./pages/ShopPage";
import GalleryPage from "./pages/GalleryPage";
import NotFoundPage from "./pages/NotFoundPage";
import Footer from "./components/Footer";
import ProductPage from "./pages/ProductPage";
import CheckoutPage from "./pages/CheckoutPage";
import CartPage from "./pages/CartPage";
import PaymentPage from "./pages/PaymentPage";
import AdminLogin from "./pages/AdminLogin";
import ShippingAndReturnsPage from "./pages/ShippingAndReturns";
import SettingsPage from "./pages/SettingsPage";
import DropsSettingsPage from "./pages/DropSettingsPage";

import { AdminProvider } from "./context/AdminContext";

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/

const App = (): React.JSX.Element => {
	/** -------------------------STATE------------------------- **/

	/** -------------------------GLOBAL VARIABLES------------------------- **/

	/** -------------------------FUNCTIONS------------------------- **/

	/** -------------------------EFFECTS------------------------- **/

	return (
		<div className='h-dvh flex flex-col justify-start items-center overflow-x-clip'>
			<AdminProvider>
				<NotificationProvider>
					<CartProvider>
						<LoadingProvider>
							<DropProvider>
								<Navbar></Navbar>
								<Routes>
									<Route path='/' element={<HomePage />} />
									<Route path='/shop' element={<ShopPage />} />
									<Route path='/shop/:productId' element={<ProductPage />} />
									<Route path='/cart' element={<CartPage />} />
									<Route path='/about' element={<AboutPage />} />
									<Route path='/gallery' element={<GalleryPage />} />
									<Route path='/checkout' element={<CheckoutPage />} />
									<Route path='/checkout/payment' element={<PaymentPage />} />
									<Route path='/contact' element={<ContactPage />} />
									<Route path='/shipping-returns' element={<ShippingAndReturnsPage />} />
									{/* ADMIN ROUTES */}
									<Route path='/admin/' element={<HomePage />} />
									<Route path='/admin/shop' element={<ShopPage />} />
									<Route path='/admin/shop/:productId' element={<ProductPage />} />
									<Route path='/admin/cart' element={<CartPage />} />
									<Route path='/admin/about' element={<AboutPage />} />
									<Route path='/admin/gallery' element={<GalleryPage />} />
									<Route path='/admin/checkout' element={<CheckoutPage />} />
									<Route path='/admin/checkout/payment' element={<PaymentPage />} />
									<Route path='/admin/contact' element={<ContactPage />} />
									<Route path='/admin/shipping-returns' element={<ShippingAndReturnsPage />} />
									{/* TODO update admin path */}
									<Route path='/admin/sign-in' element={<AdminLogin />} />
									<Route path='/admin/settings' element={<SettingsPage />} />
									<Route path='/admin/drops' element={<DropsSettingsPage />} />
									<Route path='/*' element={<NotFoundPage />} />
								</Routes>
								<Footer></Footer>
							</DropProvider>
						</LoadingProvider>
					</CartProvider>
				</NotificationProvider>
			</AdminProvider>
		</div>
	);
};
export default App;
