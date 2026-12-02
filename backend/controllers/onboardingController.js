const db = require("../config/db");

module.exports = (req, res) => {
  const {
    name, user_mode, age, gmail, aadhar, pan,
    mobile, bank, account, ifsc
  } = req.body;

  const sql = `
    INSERT INTO user_profiles
    (name, user_mode, age, gmail, aadhar, pan, mobile, bank_name, account_number, ifsc_code)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [
    name, user_mode, age, gmail, aadhar, pan,
    mobile, bank, account, ifsc
  ], (err, result) => {
    if (err) return res.send("DB Error");

    req.session.userId = result.insertId;
    res.redirect("/profile");
  });
};
