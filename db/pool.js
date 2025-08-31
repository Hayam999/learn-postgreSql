const { Pool } = require("pg");

module.exports = new Pool({
  host: "localhost",
  user: "hayam",
  database: "top_users",
  password: "hayam",
  port: 5432,
});
