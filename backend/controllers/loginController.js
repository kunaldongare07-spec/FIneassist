const db = require("../config/db");

exports.loginUser = (req, res) => {
  const { identifier } = req.body;

  const sql = `
    SELECT * FROM user_profiles
    WHERE gmail = ? OR aadhar = ?
  `;

  db.query(sql, [identifier, identifier], (err, results) => {
    if (err) {
      console.log(err);
      return res.send("Server error ❌");
    }

    if (results.length === 0) {
      return res.send("Invalid login details ❌");
    }

    const user = results[0];

    // ✅ Save session
    req.session.userId = user.id;
    req.session.userMode = user.user_mode;

    // ✅ Role-based redirect
    if (user.user_mode === "foreman") {
      return res.redirect("/foreman-dashboard");
    } else {
      return res.redirect("/profile");
    }
  });
};