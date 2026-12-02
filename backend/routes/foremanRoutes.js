const express = require("express");
const router = express.Router();
const foremanController = require("../controllers/foremanController");

router.get("/foreman-dashboard", foremanController.dashboard);
router.get("/create-chit", foremanController.createForm);
router.post("/create-chit", foremanController.createChit);

module.exports = router;