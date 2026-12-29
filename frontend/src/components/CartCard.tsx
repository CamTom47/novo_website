/** -------------------------MODULES------------------------- **/
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import converToCurrency from "../helpers/convertStringToCurrency";

/** -------------------------COMPONENTS------------------------- **/

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/

const CartCard = ({ item, idx }: { item: CartItem; idx: number }): React.JSX.Element => {
	/** -------------------------STATE------------------------- **/

	/** -------------------------FUNCTIONS------------------------- **/

	const { removeItem } = useCart();

	const handleClick = (itemId: number) => {
		removeItem(itemId);
		// navigate('/shop')
	};

	/** -------------------------EFFECTS------------------------- **/

	return (
		<div
			key={idx}
			className='grid grid-cols-8 justify-start gap-x-2 gap-y-4 min-h-36 bg-white pb-4 border-b border-light-gray xl:px-8 [&_p]:text-sm'>
			<img src={item.product.mainImage.imageData.url} className='col-span-2 w-full h-auto' />
			<div className='col-span-6 flex justify-between'>
				<div>
					{/* Name */}
					<Link className=' ' to={`/shop/${item.product.id}`}>
						{item.product.itemData.name}
					</Link>
				</div>
				<div className='flex flex-col justify-between items-end'>
					{/* Remove Button */}
					<svg
						className='size-4 box-content p-2 rounded-full hover:border'
						xmlns='http://www.w3.org/2000/svg'
						viewBox='0 0 640 640'
						onClick={() => handleClick(item.product.id)}>
						<path d='M504.6 148.5C515.9 134.9 514.1 114.7 500.5 103.4C486.9 92.1 466.7 93.9 455.4 107.5L320 270L184.6 107.5C173.3 93.9 153.1 92.1 139.5 103.4C125.9 114.7 124.1 134.9 135.4 148.5L278.3 320L135.4 491.5C124.1 505.1 125.9 525.3 139.5 536.6C153.1 547.9 173.3 546.1 184.6 532.5L320 370L455.4 532.5C466.7 546.1 486.9 547.9 500.5 536.6C514.1 525.3 515.9 505.1 504.6 491.5L361.7 320L504.6 148.5z' />
					</svg>
					{/* Price */}
					<p>$ {converToCurrency(item.product.itemData.variations?.[0].itemVariationData?.priceMoney.amount)}</p>
				</div>
			</div>
		</div>
	);
};
export default CartCard;
