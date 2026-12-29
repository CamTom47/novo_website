import BaseAPI from "./baseAPI";

class Item extends BaseAPI {
	static async getAllItems() {
		const items = await this.request("items", {}, "get");
		return items;
	}
}

export default Item;
