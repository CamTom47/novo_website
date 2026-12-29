import express from "express";
import Item from "../models/item.js";

const router = express.Router();

//Get all items
router.get("/", async (req, res, next) => {
	try {
		const items = await Item.getInventory();
		return res.status(200).json(items);
	} catch (err) {
		return err;
	}
});

//Update item statuses

export default router;
