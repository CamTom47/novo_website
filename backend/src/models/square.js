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
			return inventory;
		} catch (err) {
			console.error(err);
			return err;
		}
	};
}

export default Square;
