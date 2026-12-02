const db = require("../config/db");


// ===============================
// ALL CHIT FUNDS
// ===============================
exports.allChitFunds = (req, res) => {
  db.query("SELECT * FROM chit_funds", (err, plans) => {
    if (err) return res.send("DB Error");
    res.render("chitfunds", { plans });
  });
};


// ===============================
// CHIT DETAILS
// ===============================
exports.chitDetails = (req, res) => {
  const id = req.params.id;

  db.query("SELECT * FROM chit_funds WHERE id = ?", [id], (err, result) => {
    if (err || result.length === 0) return res.redirect("/chitfunds");
    res.render("chit-details", { plan: result[0] });
  });
};


// ===============================
// ENROLL IN CHIT
// ===============================
exports.enrollChit = (req, res) => {

  if (!req.session.userId) {
    return res.redirect("/");
  }

  const userId = req.session.userId;
  const chitId = req.params.id;

  db.query(
    "SELECT * FROM chit_funds WHERE id = ?",
    [chitId],
    (err, chitResult) => {

      if (err || chitResult.length === 0) {
        return res.redirect("/chitfunds");
      }

      const chit = chitResult[0];

      if (chit.current_members >= chit.members) {
        return res.send("This Chit Fund is already FULL ❌");
      }

      db.query(
        "SELECT * FROM chit_enrollments WHERE user_id = ? AND chit_id = ?",
        [userId, chitId],
        (err2, enrollResult) => {

          if (enrollResult.length > 0) {
            return res.redirect("/profile");
          }

          db.query(
            "INSERT INTO chit_enrollments (user_id, chit_id) VALUES (?, ?)",
            [userId, chitId],
            (err3) => {

              if (err3) {
                console.log(err3);
                return res.send("Enrollment Failed");
              }

              db.query(
                "UPDATE chit_funds SET current_members = current_members + 1 WHERE id = ?",
                [chitId],
                () => {
                  res.redirect("/chitfunds/" + chitId);
                }
              );

            }
          );

        }
      );

    }
  );
};


// ===============================
// SUBMIT BID
// ===============================
exports.submitBid = (req, res) => {

  const userId = req.session.userId;
  const chitId = req.params.id;
  const bidAmount = req.body.bid_amount;

  if (!userId) return res.redirect("/");

  const insertSql = `
    INSERT INTO chit_bids (chit_id, user_id, bid_amount)
    VALUES (?, ?, ?)
  `;

  db.query(insertSql, [chitId, userId, bidAmount], () => {
    res.redirect("/bidding/" + chitId);
  });
};


// ===============================
// CLOSE BIDDING
// ===============================
exports.closeBidding = (req, res) => {

  const chitId = req.params.id;

  db.query("SELECT * FROM chit_funds WHERE id = ?", [chitId], (err, chitResult) => {

    if (err || chitResult.length === 0) {
      return res.redirect("/chitfunds");
    }

    const chit = chitResult[0];

    db.query(
      "SELECT * FROM chit_bids WHERE chit_id = ? ORDER BY bid_amount ASC",
      [chitId],
      (err2, bids) => {

        if (err2 || bids.length === 0) {
          return res.redirect("/bidding/" + chitId);
        }

        const winner = bids[0];

        const remaining = chit.total_amount - winner.bid_amount;
        const commission = remaining * 0.05;
        const distributable = remaining - commission;
        const perMemberShare = distributable / (chit.members - 1);

        db.query(`
          UPDATE chit_funds SET
            bidding_closed = 1,
            winning_user_id = ?,
            winning_bid = ?,
            commission_amount = ?,
            distributable_amount = ?,
            per_member_share = ?
          WHERE id = ?
        `, [
          winner.user_id,
          winner.bid_amount,
          commission,
          distributable,
          perMemberShare,
          chitId
        ], () => {
          res.redirect("/bidding/" + chitId);
        });

      });

  });
};


// ===============================
// BIDDING PAGE (FIXED VERSION)
// ===============================
exports.biddingPage = (req, res) => {

  const chitId = req.params.id;

  db.query("SELECT * FROM chit_funds WHERE id = ?", [chitId], (err, chitResult) => {

    if (err || chitResult.length === 0) {
      return res.redirect("/chitfunds");
    }

    const chit = chitResult[0];

    if (chit.bidding_closed && chit.winning_user_id) {

      db.query(
        "SELECT name FROM user_profiles WHERE id = ?",
        [chit.winning_user_id],
        (err2, winnerResult) => {

          const winnerName =
            winnerResult && winnerResult.length > 0
              ? winnerResult[0].name
              : "Unknown";

          res.render("bidding", {
            chit,
            winnerName
          });

        }
      );

    } else {

      res.render("bidding", {
        chit,
        winnerName: null
      });

    }

  });

};