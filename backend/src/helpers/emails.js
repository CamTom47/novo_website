const escapeHtml = (str) => {
	return String(str)
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#39;");
};

/**
 * Rate limit by recipient address
 * Normalizing only by lowercasing means victim+1@gmail.com and victim+2@gmail.com count as different recipients,
 * though both reach the same inbox. That's a partial gap, and the other layers (CAPTCHA, IP limits) cover it.
 *  As above, use Redis if you run multiple instances.
 */

const recentRecipients = new Map(); // normalized email -> last send timestamp
const recipientCooldownMs = 60 * 60 * 1000; // 1 hr

const normalizeEmail = (email) => email.trim().toLowerCase();

const allowConfirmation = (email) => {
	const key = email.trim().toLowerCase();
	const now = new Date.now();
	const last = recentRecipients.get(key);

	if (last && now - last < recipientCooldownMs) return false;
	recentRecipients.set(key, now);
	return true;
};

const releaseConfirmation = (email) => {
	recentRecipients.delete(normalizeEmail(email));
};

// Sweep old entries so the Map can't be used to exhaust memory
setInterval(
	() => {
		const cutoff = Date.now() - recipientCooldownMs;
		for (const [key, ts] of recentRecipients) {
			if (ts < cutoff) recentRecipients.delete(key);
		}
	},
	10 * 60 * 1000,
).unref();

export { escapeHtml, allowConfirmation, releaseConfirmation };
