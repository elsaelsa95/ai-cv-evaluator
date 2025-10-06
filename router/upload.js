const router = require("express").Router();
const multer = require("multer")
const Controller = require("../controller/upload")

const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.fields([
    { name: "cv", maxCount: 1 },
    { name: "project", maxCount: 1 } 
  ]), Controller.upload);

  module.exports = router