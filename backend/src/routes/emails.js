import express from "express";
import { Resend } from "resend";
import ipLimiter from "../middleware/ipLimiter.js";
import { escapeHtml, allowConfirmation, releaseConfirmation } from "../helpers/emails.js";

const resend = new Resend(process.env.RESEND_API_KEY);
const router = express.Router();

/**
 * Three levels of security protection happening
 * 1. IP Limiting via middleware - This prevents bots from repeatedly hitting endpoint and spamming internal/external users.
 * 	- This is coming from ipLimiter middleware module
 * 2. Client side input sanitation - html from client side is santized and entered into resend email method as text, preventing injection attacks.
 * 	- This is coming from emails helpers module
 * 3. Recipient Email Rate Limiting - limits the amount of times a user can receive an email in an allotted time from.
 * 4. Honey Pot Field - Fake field placed on contact form that is not visible to a human. If field is filled out, do not submit, but still return success message to fool bot.
 */
router.post("/", ipLimiter, async (req, res, next) => {
	try {
		const emailData = req.body;

		//Honeypot Security - res.body.website is a honeypot input. No human will ever see or fill this out. If it is filled out, a bot filled it out.
		if (req.body?.website) return res.status(200).json({ message: "Contact form submitted successfully" });

		if (!allowConfirmation(emailData.email)) {
			res
				.status(403)
				.json({ message: "Too many submission to this email address have been made. Please try again later." });
			next();
		}

		const novoEmail = await sendEmailToNovo(emailData);
		if (novoEmail) {
			const confirmationSent = await sendConfirmationEmail(emailData);
			if (confirmationSent) res.status(200).json({ message: "Contact form submitted successfully" });
		}
	} catch (err) {
		return next(err);
	}
});

//Send the contact form information to Novo email.
const sendEmailToNovo = async (emailData) => {
	const { firstName, lastName, email, subject, body } = emailData;

	const safeFirstName = escapeHtml(firstName);
	const safeLastName = escapeHtml(lastName);
	const safeEmail = escapeHtml(email);
	const safeSubject = escapeHtml(subject);
	const safeBody = escapeHtml(body).replace(/\n/g, "<br>");

	const { error } = await resend.emails.send({
		from: "noreply@frameworksdev.com",
		to: process.env.RECEIVING_EMAIL,
		subject: "Novo - New Contact Form Inquiry",
		html: ` <html>
					<body style="margin:0; padding:16px; font-family: Arial, sans-serif;">
						<h1>You've received a contact form inquiry!</h1>
						<div style="background-color:#f2eade; border:1px solid #b27e5b; border-radius:6px; padding:32px 16px; max-width:600px;">

							<div style="margin-bottom:16px;">
							<h3 style="margin:0 0 4px 0; text-decoration:underline;">First Name:</h3>
							<p style="margin:0;">${safeFirstName}</p>
							</div>

							<div style="margin-bottom:16px;">
							<h3 style="margin:0 0 4px 0; text-decoration:underline;">Last Name:</h3>
							<p style="margin:0;">${safeLastName}</p>
							</div>

							<div style="margin-bottom:16px;">
							<h3 style="margin:0 0 4px 0; text-decoration:underline;">Email:</h3>
							<p style="margin:0;">${safeEmail}</p>
							</div>

							<div>
							<h3 style="margin:0 0 4px 0; text-decoration:underline;">Subject:</h3>
							<p style="margin:0;">${safeSubject}</p>
							</div>

							<div>
							<h3 style="margin:0 0 4px 0; text-decoration:underline;">Message:</h3>
							<p style="margin:0;">${safeBody}</p>
							</div>

						</div>
					</body>
				</html>`,
	});

	return !error;
};

//Send form submission confirmation email to customer
const sendConfirmationEmail = async (to) => {
	try {
		const { error } = await resend.emails.send({
			from: "noreply@frameworksdev.com",
			to,
			subject: "Novo - We recieved your message",
			html: ` <html>
					<body style="margin:0; padding:16px; font-family: Arial, sans-serif;">
						<h1>You've received a contact form inquiry!</h1>
						<div style="background-color:#f2eade; border:1px solid #b27e5b; border-radius:6px; padding:32px 16px; max-width:600px;">
							<div style="margin-bottom:16px;">
								<h1 style="margin:0 0 4px 0; text-decoration:underline;">Thank you for contacting Novo</h1>
								<p style="margin:0;">We recieved you inquiry and will get back to you soon.</p>
								<p style="color:#666; font-size:13px;">If you didn't submit this request, you can ignore this email.</p>
							</div>
						</div>
					</body>
				</html>`,
		});
		
		if (error) {
			releaseConfirmation(email);
			return false;
		}
		return true;
	} catch (err) {
		releaseConfirmation(email);
		return false;
	}
};

export default router;
