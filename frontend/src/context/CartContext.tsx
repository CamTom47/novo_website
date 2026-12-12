/** -------------------------MODULES------------------------- **/
import { createContext, useCallback, useEffect, useState, useContext } from "react";
import type { ReactNode } from "react";

declare global {
	interface ProductData {
		id: number;
		itemData: {
			imageIds: number[];
			variations?: Variation[];
			description?: string;
			name?: string;
		};
		relatedObjects?: RelatedObject[];
		mainImage: ProductImage;
	}

	interface Variation {
		"type": string;
		"id": string;
		"updated_at": Date;
		"created_at": Date;
		"version": number;
		"is_deleted": boolean;
		"present_at_all_locations": boolean;
		"item_variation_data": {
			"item_id": string;
			"name": string;
			"ordinal": number;
			"pricing_type": string;
			"price_money": {
				"amount": number;
				"currency": string;
			};
			"track_inventory": boolean;
			"sellable": boolean;
			"stockable": boolean;
		};
	}

	interface RelatedObject {
		"type": string;
		"id": string;
		"updated_at": Date;
		"created_at": Date;
		"version": number;
		"is_deleted": boolean;
		"present_at_all_locations": boolean;
		"image_data": {
			"name": string;
			"url": string;
		};
	}
	interface ProductImage {
		id: number;
		imageData: {
			url: string;
		};
	}

	interface CartProviderProps {
		children: ReactNode;
	}

	interface CartContext {
		items: CartItem[];
		addItem: (product: ProductData) => void;
		removeItem: (id: number) => void;
		totalQnty: number;
		cartTotal: number;
	}
	interface CartItem {
		product: ProductData;
		qnty: number;
	}
}

export const CartContext = createContext<CartContext | null>(null);

export function CartProvider({ children }: CartProviderProps) {
	const [items, setItems] = useState<CartItem[]>([]);
	const [totalQnty, setTotalQnty] = useState<number>(0);
	const [cartTotal, setCartTotal] = useState<number>(0);

	//TODO instantiate cart from local host if avaiable

	const addItem = useCallback(
		(product: ProductData) => {
			setItems((currentItems) => {
				//TODO update this if Frankie would like the ability to add more than one item to a cart at a time
				// const existing = currentItems.find( i => i.id === product.id)
				const updated = [...currentItems, { product, qnty: 1 }];
				localStorage.setItem("cart", JSON.stringify(updated));
				return updated;
			});
		},
		[items],
	);

	const removeItem = useCallback(
		(id: number) => {
			const cartData = items.filter((item) => item.product.id !== id);
			setItems(cartData);
			if (items.length === 0) localStorage.clear();
			else localStorage.setItem("cart", JSON.stringify(cartData));
		},
		[items],
	);

	useEffect(() => {
		if (items.length === 0) {
			const cartData = localStorage.getItem("cart");
			if (cartData && JSON.parse(cartData).length > 0) {
				const parsedData = JSON.parse(cartData);
				setItems((oldState) => [...parsedData]);
			}
		}
	}, []);

	useEffect(() => {
		setTotalQnty(() => {
			let count = 0;
			items.map((i: any) => {
				count += i.qnty;
			});

			return count;
		});
	}, [items]);

	useEffect(() => {
		let total = 0;
		for (let item of items) {
			const itemVariation = item.product.itemData.variations?.[0];
			if (!itemVariation) continue;
			let costNum = itemVariation.item_variation_data?.price_money.amount
			let costString = costNum !== undefined ? costNum.toString() : '';
			let decimalString = Number.parseFloat(
				costString
					.split("")
					.toSpliced(costString.split("").length - 2, 0, ".")
					.join(""),
			).toFixed(2);
			total += Number(decimalString);
		}
		setCartTotal(total);
	}, [items]);

	return (
		<CartContext.Provider
			value={{
				items,
				addItem,
				removeItem,
				totalQnty,
				cartTotal,
			}}>
			{children}
		</CartContext.Provider>
	);
}

export function useCart() {
	const context = useContext(CartContext);
	if (!context) {
		throw new Error("useCart must be used within a CartProvider");
	}
	return context;
}
