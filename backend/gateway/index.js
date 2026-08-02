import express from "express"
import dotenv from "dotenv"
import proxy from "express-http-proxy"
import protect from "./middleware/auth.middleware.js"
import {getCurrentUser} from "./controllers/user.controller.js"
import cors from "cors"
import cokieParser from "cookie-parser"
import {proxyWithHeader} from "./utils/proxyWithHeader.js"

dotenv.config() //It read all the enviorment variable from the .env file 

const port=process.env.PORT 

const app=express() //create an instance and have the multiple method inside it

app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
})) //CORS stands for Cross-Origin Resource Sharing. It is an Express middleware that tells the browser which websites are allowed to send requests to your backend.

app.use(express.json())
app.use(cokieParser()) //parse the cookie from the request header

//Redirect requests
app.use("/api/auth", proxy(process.env.AUTH_SERVICE))
app.use("/api/chat", protect, proxyWithHeader(process.env.CHAT_SERVICE))
app.use("/api/agent", protect, proxy(process.env.AGENT_SERVICE))

app.get("/api/me", protect,getCurrentUser)

app.get("/", (req,res)=>{
  res.json({message:"working (gateway)!"})
})

app.listen(port, ()=>{
  console.log('gateway started %d', process.env.PORT)
})


