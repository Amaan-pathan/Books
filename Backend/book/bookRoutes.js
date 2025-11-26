const express = require("express")
const router = express.Router()
const bookController = require("./bookController")

router.post("/add",bookController.addBook)

module.exports = router;