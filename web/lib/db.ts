import { Pool } from "pg";

declare global {
  var _monitoraPool: Pool | undefined;
}

export const pool =
  global._monitoraPool ??
  new Pool({
    host: process.env.PGHOST,
    user: process.env.PGUSER,
    password: process.env.PGPASSWORD,
    database: process.env.PGDATABASE,
    port: process.env.PGPORT ? Number(process.env.PGPORT) : 5432,
  });

if (process.env.NODE_ENV !== "production") {
  global._monitoraPool = pool;
}
