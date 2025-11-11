import axios from "axios"
import { describe, it, expect} from "bun:test"
import { BACKEND_URL } from "./config"


const USER_NAME = Math.random().toString();

describe("signup endpoints", ()=>{
    it("isn't able to signup if the body is incorrect",async ()=>{
        try{
            await axios.post(`${BACKEND_URL}/user/signup`,{
                email: USER_NAME,
                password: "password"
            })

            expect(false, "control shouldn't reach here")

        }catch(e){
            console.log(e)
        }
    })

     it("is able to signup if the body is correct",async ()=>{
       
            const res = await axios.post(`${BACKEND_URL}/user/signup`,{
                name: USER_NAME,
                password: "password"
            })

            expect(res.status).toBe(200)
            expect(res.data.id).toBeDefined()
    })
})




describe("signin endpoints", ()=>{
    it("isn't able to signin if the body is incorrect",async ()=>{
        try{
            await axios.post(`${BACKEND_URL}/user/signin`,{
                email: USER_NAME,
                password: "password"
            })

            expect(false, "control shouldn't reach here")

        }catch(e){
            console.log(e)
        }
    })

     it.todo("is able to signin if the body is correct",async ()=>{
       
            const res = await axios.post(`${BACKEND_URL}/user/signin`,{
                name: USER_NAME,
                password: "password"
            })

            expect(res.status).toBe(200)
    })
})