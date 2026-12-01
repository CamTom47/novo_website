/** -------------------------MODULES------------------------- **/
import React from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAdmin } from "../context/AdminContext";

/** -------------------------COMPONENTS------------------------- **/

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/

const ShoppingNav = (): React.JSX.Element => {
	/** -------------------------STATE------------------------- **/

	const { totalQnty } = useCart();
	const { isAdminSubdomain } = useAdmin();

	/** -------------------------FUNCTIONS------------------------- **/

	/** -------------------------EFFECTS------------------------- **/

	return (
		<div className='absolute top-9 right-10 flex flex-row w-fit gap-x-4'>
			{isAdminSubdomain && <NavLink to={"/settings"}>O</NavLink>}

			<NavLink to={"/cart"} className='flex relative'>
				{totalQnty !== 0 && (
					<div className='absolute right-0 z-4 flex justify-center items-center bg-brown rounded-full size-6 '>
						<p className='text-beige text-sm'>{totalQnty}</p>
					</div>
				)}

				<svg
					className='absolute right-2 top-3 md:top-12 md:right-12 size-8 fill-light-gray'
					xmlns='http://www.w3.org/2000/svg'
					viewBox='0 0 640 512'>
					<path d='M24-16C10.7-16 0-5.3 0 8S10.7 32 24 32l45.3 0c3.9 0 7.2 2.8 7.9 6.6l52.1 286.3c6.2 34.2 36 59.1 70.8 59.1L456 384c13.3 0 24-10.7 24-24s-10.7-24-24-24l-255.9 0c-11.6 0-21.5-8.3-23.6-19.7l-5.1-28.3 303.6 0c30.8 0 57.2-21.9 62.9-52.2L568.9 69.9C572.6 50.2 557.5 32 537.4 32l-412.7 0-.4-2c-4.8-26.6-28-46-55.1-46L24-16zM208 512a48 48 0 1 0 0-96 48 48 0 1 0 0 96zm224 0a48 48 0 1 0 0-96 48 48 0 1 0 0 96z' />
				</svg>
			</NavLink>
		</div>
	);
};
export default ShoppingNav;
