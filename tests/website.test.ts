import { describe, it, expect, beforeAll } from "bun:test"
import axios from "axios"
import { createUser } from "./testUtils"

let BASE_URL = "http://localhost:3000"

describe("website gets created", ()=>{

    let jwt: string, token: string;

    beforeAll(async ()=>{
        const data = await createUser()
        jwt = data.jwt;
        token = data.jwt;
        console.log(token)
    })

    it.todo("website not created if url not present",async ()=>{
       try{
         await axios.post(`${BASE_URL}/website`,{
           
        },{
             headers: {
                Authorization: token
            }
        })

        expect(false, "website created when it shouldn't")
       }catch(e){
        
       }
    })

    it.todo("website created if url is present",async ()=>{
     
        const response = await axios.post(`${BASE_URL}/website`,{
            url: "https://google.com"
        },{
             headers: {
                Authorization: token
            }
        })
        expect(response.data.id).not.toBeNull()
       
    })

    it.todo("website not created if headers not present",async ()=>{
       try{
         await axios.post(`${BASE_URL}/website`,{
           url:  "https://google.com"
        })
        
        expect(false, "website created when it shouldn't - no auth header")
       }catch(e){
        
       }
    })
})


describe("can fetch website", () => {
    let jwt: string, userId: string
    beforeAll(async ()=>{
        const data = await createUser()
        jwt = data.jwt
        userId = data.id
    })

    
})