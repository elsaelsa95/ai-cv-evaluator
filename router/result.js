const router = require("express").Router();
const Controller = require("../controller/result")

router.get("/result/:id", Controller.result);

module.exports = router