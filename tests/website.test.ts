import { describe, it, expect } from "bun:test"
import axios from "axios"

let BASE_URL = "http://localhost:3000"

describe("website gets created", ()=>{
    it("website not created if url not present",async ()=>{
       try{
         await axios.post(`${BASE_URL}/website`,{
            
        })
        expect(false, "website created when it shouldn't")
       }catch(e){
        
       }
    })

    it.todo("website created if url is present",async ()=>{
     
        const response = await axios.post(`${BASE_URL}/website`,{
            url: "https://google.com"
        })
        expect(response.data.id).not.toBeNull()
       
    })
})