const express = require("express")
const app = express()
app.use(express.json())
require("dotenv").config()
const bookRoutes = require("./book/bookRoutes")
const genreroutes = require("./genre/genreRoutes")
app.use("/books",bookRoutes)
app.use("/api/v1",genreroutes)
app.get("/",(req,res)=>{
    res.send("Api running...")
})

app.listen(process.env.PORT || 5173,()=>{
    console.log(`Server listening at ${process.env.PORT}`)
})