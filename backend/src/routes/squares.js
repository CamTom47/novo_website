import express from "express";
import { squareClient } from "../config.js";
import Square from "../models/Square.js";
import Items from "../models/item.js";
const router = express.Router();

//get all items
router.get("/", async (req, res, next) => {
	try {
		//get products from items table
		const inventory = await Square.getSquareInventory();
		return res.send(inventory);
	} catch (err) {
		console.error(err);
		return err;
	}
});

//get a specific item
router.get("/:productId", async (req, res, next) => {
	try {
		const productId = req.params.productId;
		const product = await squareClient.catalog.object.get({
			objectId: productId,
			includeRelatedObjects: true,
		});
		console.log(product);
		return res.send(product);
	} catch (err) {
		console.error(err);
		return err;
	}
});

export default router;
