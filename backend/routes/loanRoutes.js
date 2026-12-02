const express = require("express");
const router = express.Router();
const loanController = require("../controllers/loanController");

router.get("/loan-banks", loanController.showBanks);
router.get("/loan-banks/:id", loanController.bankDetails);

module.exports = router;