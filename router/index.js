const router = require("express").Router();
const routerUpload = require("./upload");

router.use(routerUpload)

module.exports = router;