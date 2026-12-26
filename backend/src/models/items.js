import db from "../../db.js";
import Square from "./square.js";

class Items {
	static seedInventory = async () => {
		const squareInventory = await Square.getInventory();
		console.log(squareInventory);

		const novoItems = squareInventory.forEach(async (novoItem) => {
			const newTime = new Date.now();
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
				[1, novoItem.id, "available", null, null, null, newTime],
			);
		});

		return squareInventory;
	};

	static clearInventory = async () => {
		await db.query(`TRUNCATE TABLE table_name`);
	};

	static getInventory = async () => {
		const response = await db.query(``);
	};
}

export default Items;
