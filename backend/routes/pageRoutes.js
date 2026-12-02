const express = require("express");
const router = express.Router();
const pageController = require("../controllers/pageController");

router.get("/", pageController.home);
router.get("/loans", pageController.loans);
router.get("/investments", pageController.investments);
router.get("/chitfunds", pageController.chitfunds);
router.get("/calculators", pageController.calculators);
router.get("/dashboard", pageController.dashboard);
router.get("/onboarding", (req, res) => {
  res.render("onboarding", { title: "Onboarding" });
});

const loginController = require("../controllers/loginController");

router.get("/login", (req, res) => {
  res.render("login", { title: "Login" });
});

router.post("/login", loginController.loginUser);

router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
});


router.post("/onboarding", require("../controllers/onboardingController"));
router.get("/profile", pageController.profile);

module.exports = router;
