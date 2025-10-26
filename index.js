

import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import ProductRoute from "./routes/product.route.js";



const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:false}))

app.get("/", (req, res) => {
    res.send("hello from server")
})

// app.post("/products", (req, res) => {
//     console.log(req.body)
//     res.send(req.body)
// })

app.use("/products", ProductRoute)


app.listen(3000, () => {
    console.log("server is running on post 3000")
})

mongoose.connect("mongodb+srv://navya_db_user:Nivi2026@server.rsk7atn.mongodb.net/crud-data?appName=server")
    .then(() => {
        console.log("connected to mongodb database")
    })
    .catch(() => {
        console.log("connection failed")
    })