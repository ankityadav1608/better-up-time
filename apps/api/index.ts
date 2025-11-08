import express from "express"
import { prismaClient } from "store/client"
import { AuthInput } from "./types"
import jwt from "jsonwebtoken"

const app = express()

app.use(express.json())

app.post("/website",async (req , res) =>{
    if(!req.body.url){
        res.status(411).json({})
    }
   const website = await prismaClient.website.create({
        data: {
            url: req.body.url,
            user_id: req.userId
        }
    })
    res.json({
        id: website.id
    })
})

app.get("/status/:websiteId",(req , res) =>{
    
})

app.post("/user/signup",async (req,res)=>{
    const data = AuthInput.safeParse(req.body)
    if(!data.success){
        res.status(403).send("")
        return
    }
   try{
    const user = await prismaClient.user.create({
        data: {
            name: data.data.name,
            password: data.data.password
        }
    })
    res.status(200).json({
        id: user.id
    })
   }catch(e){
    res.status(403).send("")
   }
})

app.post("/user/signin",async (req,res)=>{
     const data = AuthInput.safeParse(req.body)
    if(!data.success){
        res.status(403).send("")
        return
    }

    const user = await prismaClient.user.findFirst({
        where: {
            name: data.data.name
        }
    })

    if(user?.password!=data.data.password){
         res.status(403).send("")
        return
    }

    const token = jwt.sign({
        sub: user.id
    }, process.env.JWT_SECRET!)

    res.json({
        jwt: token
    })
})


app.listen(3000, ()=>{
    console.log("server is running on port 3000")
})