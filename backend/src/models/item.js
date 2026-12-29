import db from "../db.js";
import Square from "./square.js";

class Items {
	static seedInventory = async () => {
		const squareInventory = await Square.getSquareInventory();
		// console.log("square inventory", squareInventory);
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
		const response = await db.query(`SELECT * FROM items`);
		return response.rows;
	};
}

export default Items;
