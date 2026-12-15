import express from "express";
import Drop from "../models/drop.js";

const router = express.Router();

/**
 * When drop goes live
 *  - create and seed items db
 */

/**
 * When drop is deactivated
 * - clear and drop items db
 */

router.get("/", async (req, res, next) => {
	const isAvailable = await Drop.getDropAvailability();
	res.status(200).json({ isAvailable });
});

//De/Activate drop
router.post("/", async (req, res, next) => {
	try {
		const { setDropTo } = req.body;
		const updatedDropStatus = await Drop.setDropStatus(setDropTo);
		res.status(200).json({ message: `Drop status set to ${updatedDropStatus}` });
	} catch (err) {
		console.error(err);
		return err;
	}
});

export default router;
