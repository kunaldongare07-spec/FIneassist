const db = require("../config/db");

/* HOME */
exports.home = (req, res) => {
  res.render("home", { title: "FinAssist | Home" });
};

/* LOANS */
exports.loans = (req, res) => {
  res.render("loans", { title: "Loans" });
};

/* INVESTMENTS */
exports.investments = (req, res) => {
  res.render("investments", { title: "Investments" });
};


exports.chitfunds = (req, res) => {
  db.query("SELECT * FROM chit_funds", (err, plans) => {
    if (err) return res.send("DB Error");
    res.render("chitfunds", { plans });
  });
};

/* CALCULATORS */
exports.calculators = (req, res) => {
  res.render("calculators", { title: "Calculators" });
};

/* DASHBOARD */
exports.dashboard = (req, res) => {
  const mode = req.query.mode || "student";
  const userId = req.session.userId;

  if (!userId) {
    return res.redirect("/");
  }

  db.query(
    "SELECT name FROM user_profiles WHERE id = ?",
    [userId],
    (err, results) => {
      if (err || results.length === 0) {
        return res.redirect("/");
      }

      res.render("dashboard", {
        title: "Dashboard",
        mode: mode,
        name: results[0].name
      });
    }
  );
};

exports.profile = (req, res) => {

  const userId = req.session.userId;

  const userSql = "SELECT * FROM user_profiles WHERE id = ?";
  const chitSql = `
    SELECT c.*
    FROM chit_enrollments e
    JOIN chit_funds c ON e.chit_id = c.id
    WHERE e.user_id = ?
  `;

  db.query(userSql, [userId], (err, userResult) => {

    if (err || userResult.length === 0) {
      return res.redirect("/");
    }

    db.query(chitSql, [userId], (err2, enrolledChits) => {

      res.render("profile", {
        user: userResult[0],
        enrolledChits
      });

    });
  });
};