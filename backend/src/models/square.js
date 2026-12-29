import { squareClient } from "../config.js";

class Square {
	static getSquareInventory = async () => {
		try {
			const inventory = await squareClient.catalog.search({
				includeRelatedObjects: true,
				includeCategoryPathToRoot: true,
				query: {
					sortedAttributeQuery: {
						attributeName: "name",
						sortOrder: "ASC",
					},
				},
			});
			// console.log("square inventory", inventory);
			const squareInventory = inventory.map((squareItem) => {
				console.log("square items", squareItem);
				// ...squareItem,
				// mainImage: inventory.relatedObjects.find(
				// 	(relatedObjects) => relatedObjects.id === squareItem.itemData.imageIds[0]
				// )
			});
			// return inventory;
		} catch (err) {
			console.error(err);
			return err;
		}
	};
}

export default Square;
