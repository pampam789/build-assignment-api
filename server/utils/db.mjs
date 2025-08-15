// Create PostgreSQL Connection Pool here !
import * as pg from "pg";
const { Pool } = pg.default;


const connectionPool = new Pool({
  user: "postgres",
  password: "11371137",
  host: "localhost",
  port: 5432,
  database: "lms-assignment",
});

export default connectionPool;
