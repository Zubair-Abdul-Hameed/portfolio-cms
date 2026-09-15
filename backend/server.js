require("dotenv").config()

const express = require("express")
const cors = require("cors") //Adds header to the response that tell the browser which origin's js can read it
const connectDB = require("./config/db.js")
const errorMiddleware = require("./middleware/errorMiddleware.js")

const app = express()

process.on("unhandledRejection", (err) => {
  console.log("Unhandled Rejection:", err)
})
process.on("uncaughtException", (err) => {
  console.log("Uncaught Exception:", err)
  process.exit(1)
})
app.use(express.json())
app.use(cors())



app.get("/", (req, res) => {
    res.send("CONNECTED!!")
})

app.use((req, res, next) => {
    res.status(404).json({message: `Cannot ${req.method} ${req.originalUrl}`})
})


app.use(errorMiddleware);

const startServer = async () => {
    await connectDB()
    const port = process.env.PORT || 5000
    app.listen(port, () => {
        console.log("connected to http://localhost:5000/")
    })
}  

startServer()