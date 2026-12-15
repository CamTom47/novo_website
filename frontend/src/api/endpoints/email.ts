import BaseAPI from "./baseAPI";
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

class Email extends BaseAPI {
	static async sendEmail(emailData: Email) {
		const email = await this.request("emails", emailData, "post");
		console.log("email", email);
		return;
	}
}

export default Email;
