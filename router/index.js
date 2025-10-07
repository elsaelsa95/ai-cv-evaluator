const router = require("express").Router();
const routerUpload = require("./upload");
const routerEvaluate = require("./evaluate")

router.use(routerUpload)
router.use(routerEvaluate)

module.exports = router;