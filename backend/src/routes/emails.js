import express from "express";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const router = express.Router();

router.post("/", (req, res, next) => {
	const email = req.body;
	sendEmail(email);
});

const sendEmail = async (email) => {
	const { firstName, lastName, email, subject, body } = email;

	resend.emails.send({
		from: email,
		to: process.env.RECEIVING_EMAIL,
		subject: subject,
		html: `<div>
                    <h2>From: ${firstName} ${lastName}</h2>
                    <p>${body}</p>
        </div>`,
	});
};

export default router;
