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

			const inventoryWithMappedImage = inventory.objects.map((item) => {
				return {
					...item,
					mainImage: inventory.relatedObjects.find((object) => object.id === item.itemData.imageIds[0]),
				};
			});

			return inventoryWithMappedImage;
		} catch (err) {
			console.error(err);
			return err;
		}
	};
}

export default Square;
