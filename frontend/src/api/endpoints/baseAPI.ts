import axios from "axios";
const BASE_URL = "http://localhost:3001";
import type { AxiosResponse } from "axios";

class BaseAPI {
	static request = async <T>(
		endpoint: string,
		data: object = {},
		method: string = "get",
	): Promise<AxiosResponse<T>> => {
		try {
			console.debug("API Call:", endpoint, data, method);
			console.log("endpoint", endpoint);
			const url: string = `${BASE_URL}/${endpoint}`;
			const params = method === "get" ? data : {};
			return axios<T>({ url, params, method, data });
		} catch (error) {
			console.error("API ERROR:", error);
			throw error;
		}
	};
}

export default BaseAPI;
