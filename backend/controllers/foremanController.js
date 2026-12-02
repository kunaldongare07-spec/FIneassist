const db = require("../config/db");

exports.dashboard = (req, res) => {

  if (!req.session.userId || req.session.userMode !== "foreman") {
    return res.redirect("/");
  }

  const foremanId = req.session.userId;

  const sql = "SELECT * FROM chit_funds WHERE foreman_id = ?";

  db.query(sql, [foremanId], (err, results) => {

    if (err) {
      console.log(err);
      return res.send("Database Error");
    }

    const totalCreated = results.length;

    const ongoing = results.filter(chit => chit.duration_months > 0);
    const completed = results.filter(chit => chit.duration_months === 0);

    // Simple trust score logic
    const trustScore = totalCreated > 0
      ? Math.min(10, Math.round((completed.length / totalCreated) * 10))
      : 0;

    const pendingFillup = []; // we will upgrade this later

    res.render("foreman-dashboard", {
      ongoing,
      completed,
      totalCreated,
      pendingFillup,
      trustScore
    });

  });

};



exports.createForm = (req, res) => {

  if (req.session.userMode !== "foreman") {
    return res.redirect("/");
  }

  res.render("create-chit");

};



exports.createChit = (req, res) => {

  const foremanId = req.session.userId;

  const {
    plan_name,
    total_amount,
    monthly_emi,
    duration_months,
    members,
    risk_level
  } = req.body;

  const sql = `
    INSERT INTO chit_funds
    (plan_name, total_amount, monthly_emi, duration_months, members, risk_level, foreman_id)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [plan_name, total_amount, monthly_emi, duration_months, members, risk_level, foremanId],
    (err) => {

      if (err) {
        console.log(err);
        return res.send("Error creating chit");
      }

      res.redirect("/foreman-dashboard");
    }
  );

};