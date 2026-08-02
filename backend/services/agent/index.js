import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/db.js"
import router from "./routes/agent.routes.js"

dotenv.config() //It read all the enviorment variable from the .env file 

const port=process.env.PORT 

const app=express() //create an instance and have the multiple method inside it
app.use(express.json()) //is a middleware that parses JSON in the request body
app.use("/",router)
app.listen(port, ()=>{
  console.log('agent started %d', process.env.PORT)
  connectDb()
})


