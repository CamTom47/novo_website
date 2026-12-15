import axios from "axios";
const BASE_URL = "http://localhost:3001";

class BaseAPI {
	static request = async (endpoint: string, data: object = {}, method: string = "get") => {
		console.debug("API Call:", endpoint, data, method);
		console.log("endpoint", endpoint);
		const url: string = `${BASE_URL}/${endpoint}`;
		const params = method === "get" ? data : {};
		try {
			const response = await axios({ url, params, method, data });
			return response;
		} catch (err) {
			console.error("API ERROR:", err);
			return err;
		}
	};
}

export default BaseAPI