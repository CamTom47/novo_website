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
	try {
		const isAvailable = await Drop.getDropAvailability();
		return res.status(200).json({ isAvailable });
	} catch (err) {
		console.error(err);
		return err;
	}
});

//De/Activate drop
router.post("/", async (req, res, next) => {
	try {
		const { isAvailable } = req.body;
		//Seed items table
		const updatedDropStatus = await Drop.setDropStatus(isAvailable);
		const updatedDropMessage = updatedDropStatus.isAvailable ? "Drop is live." : "Drop is no longer live.";
		res.status(200).json({ message: updatedDropMessage, isAvailable: updatedDropStatus });
	} catch (err) {
		console.error(err);
		return err;
	}
});

export default router;
