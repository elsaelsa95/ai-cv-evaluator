const router = require("express").Router();
const routerUpload = require("./upload");
const routerEvaluate = require("./evaluate")
const routerResult = require("./result")

router.use(routerUpload)
router.use(routerEvaluate)
router.use(routerResult)

module.exports = router;