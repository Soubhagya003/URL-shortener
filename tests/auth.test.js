import request from 'supertest'
import app from '../server.js'

describe("auth routes",()=>{
    test("login returns token",async()=>{
        const res=await request(app)
              .post("/api/auth/login")
              .send({
                email:"john@gmail.com",
                password:"123456"
              })
       
        expect(res.statusCode).toBe(200)

        expect(res.body.token).toBeDefined() // check token exists

        
    })
    
}) // describe-> group tests