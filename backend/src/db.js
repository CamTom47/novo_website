import pg from "pg";

const { Client } = pg;
const SHOP_DB_PW = process.env.POSTGRES_PASSWORD;

const db = await new Client({ connectionString: `postgres://shop:${SHOP_DB_PW}@localhost:5433/shop` });

db.connect();

export default db;
