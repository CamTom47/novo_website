import ratelimit from "express-rate-limit";

//Rate limiting Middleware
/**
 * Rate limit by IP - Caps how many requests a single source can make in a time window
 */

const ipLimiter = ratelimit({
	windowMs: 15 * 60 * 1000, // 15 Minutes
	limit: 5, //5 submissions for window
	standardHeaders: "draft-7",
	legacyHeaders: false,
	message: { error: "Too many requests. Please try again later." },
});

export default ipLimiter;
