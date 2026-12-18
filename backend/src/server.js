import { PORT } from "./config.js";
import app from "./app.js";
import { getCatalog } from "./helpers/catalogCache.js";
import pool from './db.js';

const start = async () => {
	try {
		// await pool.query("SELECT 1"); //fail early if DB not available
		// await getCatalog();
	} catch (err) {
		console.error("Startup failed", err.message);
		process.exit(1);
	}
	app.listen(PORT, async () => {
		console.log(`App started listening on http://localhost:${PORT}`);
	});
};

start();
