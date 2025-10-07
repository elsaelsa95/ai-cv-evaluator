const router = require("express").Router();
const Controller = require("../controller/evaluate")

router.post("/evaluate", Controller.evaluate);

module.exports = router