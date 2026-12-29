/** -------------------------MODULES------------------------- **/
import React, { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import CartCard from "../components/CartCard";
import OrderSummary from "../components/OrderSummary";
/** -------------------------COMPONENTS------------------------- **/

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/

const CartPage = (): React.JSX.Element => {
	/** -------------------------STATE------------------------- **/
	const { items, removeItem, cartTotal } = useCart();

	/** -------------------------FUNCTIONS------------------------- **/
	const navigate = useNavigate();

	/** -------------------------EFFECTS------------------------- **/

	return (
		<div className='h-full w-full xl:h-content-laptop'>
			<div className='flex flex-col justify-between w-full h-content-mobile overflow-y-scroll no-scrollbar xl:hidden'>
				<div className='flex flex-col px-2 h-full'>
					<h1 className='text-2xl font-semibold'>Shopping Cart</h1>
					{items.length > 0 ? (
						<div className=' w-full'>
							<div className='w-full gap-y-2 flex py-4 flex-col'>
								{items.map((item, idx) => (
									<CartCard key={idx} item={item} idx={idx} />
								))}
							</div>
						</div>
					) : (
						<div className='flex items-center justify-center h-full w-full'>
							<p>Your cart is currently empty</p>
						</div>
					)}
				</div>
				{/* Checkout Summary */}
				{items.length > 0 && (
					<div
						className='grid grid-cols-4 h-20 py-8 box-content px-2'
						style={{ boxShadow: "0 -5px 20px .01px lightgray" }}>
						<p className='col-span-2 text-xl'>Subtotal</p>
						<p className='col-span-2 justify-self-end text-lg'>${cartTotal.toFixed(2)}</p>
						<div className='col-span-2'></div>
						<div className='relative col-span-2 justify-self-end place-self-end w-28 h-fit'>
							<img src='/assets/button_clay.svg' alt='Novo Shop Link' className='w-full h-full' />
							<Link
								to='/checkout'
								className='absolute flex items-center justify-center w-full h-full text-lg top-0 left-0 text-nowrap text-clay '
								style={{ fontFamily: "cheap-pine-sans, sans-serif", fontStyle: "normal", fontWeight: 400 }}>
								CHECKOUT
							</Link>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};
export default CartPage;
