const db = require("../config/db");

exports.showBanks = (req, res) => {
  db.query("SELECT * FROM banks", (err, results) => {
    if (err) return res.send("Database Error");
    res.render("loan-banks", { banks: results });
  });
};

exports.bankDetails = (req, res) => {
  const id = req.params.id;

  db.query("SELECT * FROM banks WHERE id = ?", [id], (err, result) => {
    if (err || result.length === 0)
      return res.redirect("/loan-banks");

    res.render("loan-details", { bank: result[0] });
  });
};
