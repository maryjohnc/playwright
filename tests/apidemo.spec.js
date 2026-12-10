const { test ,expect} =require("@playwright/test")
test("@api get request-retrieve data",async({request})=>{
    const response=await request.get("https://jsonplaceholder.typicode.com/users")
    expect(response.ok()).toBeTruthy()
    const body=await response.json()
    expect(body.length).toBeGreaterThan(0)
    console.log(body[3].name)

})

test("@api POST Request-create data",async({request})=>{
    const response=await request.post("https://jsonplaceholder.typicode.com/users",{
        data:{
            name:"Annmary",
            email:"annmary@gmail.com",
            username:"amj"
        }
    })
    expect(response.status()).toBe(201)
    const responsebody=await response.json()
    expect(responsebody.name).toBe("Annmary")
})