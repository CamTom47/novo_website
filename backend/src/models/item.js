import db from "../db.js";
import Square from "./square.js";

class Items {
	static seedInventory = async () => {
		const squareInventory = await Square.getSquareInventory();
		squareInventory.objects.forEach(async (squareItem) => {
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
		await db.query(`TRUNCATE TABLE table_name`);
	};

	static getInventory = async () => {
		const squareInventory = await Square.getSquareInventory();
		const novoInventory = await db.query(`SELECT * FROM items`);
		const combinedInventory = squareInventory.map((squareItem) => {
			return {
				...squareItem,
				novoInventory: novoInventory.rows.find((novoItem) => novoItem.square_variation_id === squareItem.id),
			};
		});
		console.log(combinedInventory);
		return combinedInventory;
	};
}

export default Items;
