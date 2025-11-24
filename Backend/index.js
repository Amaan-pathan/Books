const express = require("express")
const app = express()
app.use(express.json())

app.get("/",(req,res)=>{
    res.send("Hello")
})
const PORT = 5173
app.listen(PORT,()=>{
    console.log(`Server listening at ${PORT}`)
})