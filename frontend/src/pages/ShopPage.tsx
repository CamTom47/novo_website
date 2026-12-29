/** -------------------------MODULES------------------------- **/
import React, { useEffect, useState } from "react";
import NovoAPI from "../api/NovoAPI";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import converToCurrency from "../helpers/convertStringToCurrency";
import { useDrop } from "../context/DropContext";
import { useLoading } from "../context/LoadingContext";

/** -------------------------COMPONENTS------------------------- **/

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/
interface ProductData {
	id: number;
	itemData: {
		imageIds: number[];
		name: string;
		variations: [{ itemVariationData: { priceMoney: { amount: string } } }];
	};
	mainImage: ProductImage;
	novoInventory: {
		id: string;
		drop_id: string;
		square_variation_id: string;
		status: string;
		held_by: string;
		held_until: Date;
		sold_at: Date;
		created_at: Date;
	};
}
interface ProductImage {
	id: number;
	imageData: {
		url: string;
	};
}

const ShopPage = (): React.JSX.Element => {
	/** -------------------------STATE------------------------- **/
	const [productData, setProductData] = useState<ProductData[]>([]);
	const [errors, setErrors] = useState<{ message: string } | null>(null);

	const { setIsLoading } = useLoading();
	const { addItem } = useCart();
	const { dropSettings, getDropSettings } = useDrop();

	const navigate = useNavigate();

	/** -------------------------FUNCTIONS------------------------- **/

	const getAllProducts = async () => {
		try {
			setIsLoading(true);
			const response: any = await NovoAPI.Item.getAllItems();
			const products = response.data;
			console.log("products", products);

			setProductData(products as ProductData[]);
			setIsLoading(false);
		} catch (err) {
			setErrors({ message: "An error occurred when loading this page. Please refresh." });
			throw new Error("products not loading");
		}
	};

	const handleReroute = (e: React.MouseEvent<HTMLAnchorElement>, image: ProductImage) => {
		e.preventDefault();
		const productId = productData.filter((product) => product.itemData.imageIds.includes(image.id))[0].id;
		navigate(`${productId}`);
	};

	/** -------------------------EFFECTS------------------------- **/
	useEffect(() => {
		getDropSettings();
		getAllProducts();
	}, []);

	const productImageComponents = productData.map((product: ProductData, idx: number) => (
		<div key={idx} className='flex flex-col justify-between h-80'>
			<a onClick={(e) => handleReroute(e, product.mainImage)} target='#'>
				<img src={product.mainImage.imageData.url} alt='' />
			</a>
			<p className='text-center'>
				{product.itemData.name}
				<br />${converToCurrency(product.itemData.variations[0].itemVariationData.priceMoney.amount)}
			</p>
			<div className='relative '>
				<img src='/assets/button_brown.svg' alt='Novo Shop Link' className='w-full h-auto ' />
				{product.novoInventory.status === "available" ? (
					<button
						type='button'
						className='absolute w-full h-full text-lg text-nowrap left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 text-brown '
						style={{ fontFamily: "cheap-pine-sans, sans-serif", fontStyle: "normal", fontWeight: 400 }}
						onClick={() => addItem(product)}>
						ADD TO CART
					</button>
				) : (
					<button
						disabled
						type='button'
						className='absolute w-full h-full text-lg text-nowrap left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 text-brown '
						style={{ fontFamily: "cheap-pine-sans, sans-serif", fontStyle: "normal", fontWeight: 400 }}>
						SOLD OUT
					</button>
				)}
			</div>
		</div>
	));

	return (
		<div className='grid grid-cols-2 h-full  gap-x-8 gap-y-8 mx-8 mb-12 xl:grid-cols-3 xl:gap-x-4 xl:gap-y-4 xl:mx-80'>
			{errors !== null && errors.message !== "" ? (
				<p>{errors?.message}</p>
			) : !dropSettings.isAvailable ? (
				<div className='flex h-full w-full items-center justify-center  col-span-2'>
					<h1 className='w-full '>Drop Incoming</h1>
				</div>
			) : (
				productImageComponents
			)}
		</div>
	);
};
export default ShopPage;
