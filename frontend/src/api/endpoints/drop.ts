import BaseAPI from "./baseAPI";
declare global {
	interface Drop {
		dropStatus: boolean;
	}
}

class Drop extends BaseAPI {
	static async updateDropStatus(dropData: Drop) {
		const drop = await this.request("drosp", dropData, "post");
		return;
	}
}

export default Drop;
