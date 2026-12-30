import db from "../db.js";
import Square from "./square.js";
import Drop from "./drop.js";

class Items {
	static seedInventory = async () => {
		const squareInventory = await Square.getSquareInventory();
		console.log("squareInventory", squareInventory);
		squareInventory.forEach(async (squareItem) => {
			const timestamp = new Date().toISOString();
			await db.query(
				`
                INSERT INTO items (
                                    drop_id,
                                    square_variation_id,
                                    status,
                                    held_by,
                                    held_until,
                                    sold_at,
                                    created_at
                                ) VALUES ($1, $2, $3, $4, $5, $6, $7)`,
				[1, squareItem.id, "available", null, null, null, timestamp],
			);
		});
	};

	static clearInventory = async () => {
		await db.query(`TRUNCATE TABLE items RESTART IDENTITY`);
	};

	static getInventory = async () => {
		const dropAvailable = await Drop.getDropAvailability();
		if (!dropAvailable) return { message: "Drop not available" };

		const squareInventory = await Square.getSquareInventory();
		const novoInventory = await db.query(`SELECT * FROM items`);
		const combinedInventory = squareInventory.map((squareItem) => {
			return {
				...squareItem,
				novoInventory: novoInventory.rows.find((novoItem) => novoItem.square_variation_id === squareItem.id),
			};
		});
		return combinedInventory;
	};
}

export default Items;
