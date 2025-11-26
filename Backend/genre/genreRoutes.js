const express = require("express")
const router = express.Router()
const genreController = require("./genreController")

router.post("/add",genreController.addGenre)

module.exports = router;

