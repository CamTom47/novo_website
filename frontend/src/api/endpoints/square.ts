import BaseAPI from "./baseAPI";

class Square extends BaseAPI {
	static findAllProducts = async () => {
		try {
			const response = await this.request("products", {}, "get");
			return response;
		} catch (err) {
			console.error(err);
			return err;
		}
	};

	static findAProduct = async (productId: string) => {
		try {
			const response = await this.request(`products/${productId}`, {}, "get");
			return response;
		} catch (err) {
			console.error(err);
			return err;
		}
	};
	static findProductImages = async () => {
		try {
			const response = await this.request("products/images", {}, "get");
			return response;
		} catch (err) {
			console.error(err);
			return err;
		}
	};
	static startAnOrder = async (data: any) => {
		try {
			const response = await this.request("orders", data, "post");
			return response;
		} catch (err) {
			console.error(err);
			return err;
		}
	};
}

export default Square;
