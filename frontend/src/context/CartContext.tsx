/** -------------------------MODULES------------------------- **/
import { createContext, useCallback, useEffect, useState, useContext, useMemo } from "react";
import type { ReactNode } from "react";
import { useNotification } from "./NotificationContext";
import type { UUIDTypes } from "uuid";
import { v4 as uuid } from "uuid";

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
		"itemVariationData": {
			"item_id": string;
			"name": string;
			"ordinal": number;
			"pricing_type": string;
			"priceMoney": {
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
		cartId: UUIDTypes;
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
	//STATE
	const [cartId, setCartId] = useState<string>(uuid());
	const [items, setItems] = useState<CartItem[]>(() => {
		try {
			const saved = localStorage.getItem("cart");
			return saved ? JSON.parse(saved) : [];
		} catch {
			return [];
		}
	});

	const { alerts, addAlert, clearAlert } = useNotification();

	const totalQnty = useMemo(() => items.reduce((sum, i) => sum + i.qnty, 0), [items]);
	const cartTotal = useMemo(() => {
		const cents = items.reduce((sum, i) => {
			const amount = i.product.itemData.variations?.[0]?.itemVariationData?.priceMoney.amount ?? 0;
			return sum + amount * i.qnty;
		}, 0);
		return cents / 100;
	}, [items]);

	//FUNCTIONS

	const removeItem = useCallback(
		(id: number) => {
			const itemToBeRemoved = items.filter((item) => item.product.id === id)[0];
			setItems((current) => current.filter((item) => item.product.id !== id));
			addAlert(`${itemToBeRemoved.product.itemData.name} was removed from your cart.`, "cart");
		},
		[addAlert, alerts, clearAlert],
	);

	//TODO update this if Frankie would like the ability to add more than one item to a cart at a time
	// const existing = currentItems.find( i => i.id === product.id)
	const addItem = useCallback(
		(product: ProductData) => {
			const itemMatch = items.findIndex((item) => item.product.id === product.id);
			if (itemMatch === -1) {
				setItems((currentItems) => [...currentItems, { product, qnty: 1 }]);
				addAlert(`${product.itemData.name} was added to your cart.`, "cart");
			} else {
				addAlert(`${product.itemData.name} is already in your cart.`, "cart");
			}
		},
		[addAlert, items],
	);

	//#endregion

	// USE EFFECT
	//Updates local storage whenever the items state updates.
	useEffect(() => {
		if (items.length === 0) localStorage.removeItem("cart");
		else localStorage.setItem("cart", JSON.stringify(items));
	}, [items]);

	return (
		<CartContext.Provider
			value={{
				items,
				addItem,
				removeItem,
				totalQnty,
				cartTotal,
				cartId,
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
