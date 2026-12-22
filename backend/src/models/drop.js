import db from "../db.js";

class Drop {
	static getDropAvailability = async () => {
		try {
			const response = await db.query(`SELECT id, is_available AS "isAvailable" FROM drops`);
			console.log("response", response.rows[0]);
			const { isAvailable } = response.rows[0];
			return isAvailable;
		} catch (err) {
			console.error(err);
			return err;
		}
	};

	static setDropStatus = async (dropStatus) => {
		try {
			const response = await db.query(
				`UPDATE drops
                SET is_available = $1
                WHERE id = 1
                RETURNING is_available AS "isAvailable"`,
				[dropStatus],
			);
			console.log("response", response);
			return response.rows[0];
		} catch (err) {
			return err;
		}
	};
}

export default Drop;
