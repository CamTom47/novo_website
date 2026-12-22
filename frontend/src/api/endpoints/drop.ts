import BaseAPI from "./baseAPI";
declare global {
	interface Drop {
		dropStatus?: boolean;
	}
}
interface DropResponse {
	isAvailable: boolean;
	message?: string;
}

class Drop extends BaseAPI {
	static async getDropStatus(): Promise<DropResponse> {
		const response = await this.request<DropResponse>("drops", {}, "get");
		return response.data;
	}

	static async updateDropStatus(dropData: Drop): Promise<DropResponse> {
		const response = await this.request<DropResponse>("drops", dropData, "post");
		return response.data;
	}
}

export default Drop;
