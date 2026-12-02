const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "127.0.0.1",
  user: "root",
  password: "142005",        // ← very important
  database: "finassist",
  port: 3306
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:");
    console.error(err.message);
  } else {
    console.log("✅ MySQL Connected Successfully");
  }
});

module.exports = db;
