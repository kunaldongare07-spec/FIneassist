if (chitResult[0].bidding_closed && chitResult[0].winning_user_id) {

  db.query(
    "SELECT name FROM user_profiles WHERE id = ?",
    [chitResult[0].winning_user_id],
    (err3, result) => {

      const winnerName = result[0].name;

      res.render("bidding", {
        chit: chitResult[0],
        winnerName
      });

    }
  );

} else {

  res.render("bidding", {
    chit: chitResult[0],
    winnerName: null
  });

}