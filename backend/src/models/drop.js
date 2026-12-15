import db from "../db.js";

class Drop {
	static getDropAvailability = async () => {
		try {
			const drop = await db.query(`SELECT id, is_available AS "isAvailable" FROM DROPS`);

			const { isAvailable } = drop;
			return isAvailable;
		} catch (err) {
			return err;
		}
	};

	static setDropStatus = async (setDropTo) => {
		try {
			const updatedResponse = await db.query(
				`UPDATE drops
                SET is_available = $1
                WHERE id = 1
                RETURNING is_available AS "isAvailable"`,
				[setDropTo],
			);
			return updatedResponse;
		} catch (err) {
			return err;
		}
	};
}

export default Drop;
