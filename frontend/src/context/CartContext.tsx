/** -------------------------MODULES------------------------- **/
import { createContext, useCallback, useEffect, useState, useContext, useMemo } from "react";
import type { ReactNode } from "react";
import { v4 as uuid } from "uuid";

import NotificationToast from "../components/NotificationToast";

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

	interface Alert {
		uuid: string;
		message: string;
	}
}

export const CartContext = createContext<CartContext | null>(null);

export function CartProvider({ children }: CartProviderProps) {
	//STATE
	const [items, setItems] = useState<CartItem[]>(() => {
		try {
			const saved = localStorage.getItem("cart");
			return saved ? JSON.parse(saved) : [];
		} catch {
			return [];
		}
	});
	const [alerts, setAlerts] = useState<Alert[]>([]); //array of alerts that trigger toast notifications
	
	const totalQnty = useMemo(() => items.reduce((sum, i) => sum + i.qnty, 0), [items]);
	const cartTotal = useMemo(() => {
		const cents = items.reduce((sum, i) => {
			const amount = i.product.itemData.variations?.[0]?.item_variation_data?.price_money.amount ?? 0;
			return sum + amount * i.qnty;
		}, 0);
		return cents / 100;
	}, [items]);

	//FUNCTIONS

	const removeItem = useCallback(
		(id: number) => {
			setItems((current) => current.filter((item) => item.product.id !== id));
		},
		[],
	);

	//#region - Alerts

	const clearAlert = useCallback((alertId: string) => {
		setAlerts((current) => current.filter((alert) => alert.uuid !== alertId));
	}, []);

	const addAlert = useCallback(
		(message: string) => {
			const newUUID = uuid();
			setAlerts((current) => [...current, { uuid: newUUID, message }]);
			setTimeout(() => {
				clearAlert(newUUID);
			}, 5000);
			return;
		},
		[clearAlert],
	);

	//TODO update this if Frankie would like the ability to add more than one item to a cart at a time
	// const existing = currentItems.find( i => i.id === product.id)
	const addItem = useCallback(
		(product: ProductData) => {
			setItems((currentItems) => [...currentItems, { product, qnty: 1 }]);
			addAlert(`${product.itemData.name} was added to your cart.`);
		},
		[addAlert],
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
			}}>
			<div className='fixed top-8 -translate-x-1/2 left-1/2 flex flex-col gap-y-4 h-fit z-9999'>
				{alerts.map((alert) => (
					<NotificationToast
						key={alert.uuid}
						uuid={alert.uuid}
						message={alert.message}
						clearAlert={clearAlert}></NotificationToast>
				))}
			</div>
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
