import axios from "axios";
const BASE_URL = "http://localhost:3001";

declare global {
	interface Email {
		firstName: string;
		lastName: string;
		email: string;
		subject: string;
		body: string;
		turnstileToken?: string;
		website?: string;
	}
}

class EmailApi {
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

	static async sendEmail(emailData: Email) {
		const email = await this.request("emails", emailData, "post");
		console.log("email", email);
		return;
	}
}

export default EmailApi;
