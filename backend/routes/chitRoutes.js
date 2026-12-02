const express = require("express");
const router = express.Router();
const chitController = require("../controllers/chitController");

router.get("/chitfunds", chitController.allChitFunds);
router.get("/chitfunds/:id", chitController.chitDetails);
router.post("/chitfunds/enroll/:id", chitController.enrollChit);

router.get("/bidding/:id", chitController.biddingPage);
router.post("/submit-bid/:id", chitController.submitBid);
router.post("/close-bidding/:id", chitController.closeBidding);
module.exports = router;
