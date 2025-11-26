const express = require("express")
const router = express.Router()
const genreController = require("./genreController")

router.post("/genres",genreController.addGenre)
router.get("/genres",genreController.getGenre)
router.get("/genres/:genreId",genreController.getGenreById)
router.patch("/genres/:genreId",genreController.updateGenre)
router.delete("/genres/:genreId",genreController.deleteGenre)
module.exports = router;

