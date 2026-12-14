import { PORT } from "./config.js";
import app from "./app.js";
import db from './db.js';

app.listen(PORT, async () => {
	console.log('db', db);
	console.log(`App started listening on http://localhost:${PORT}`);
});
