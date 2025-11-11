//import json-server---common js system

const jsonServer=require('json-server')
 
//create a server
const server= jsonServer.create()

//middlewares fo configuration--like json parsing,stringyfy,resource sharing

 const middleware=jsonServer.defaults()

 
//path to database
 const route=jsonServer.router('db.json')

//using middleware and route in the server
 server.use(middleware)
 server.use(route)

 //port to run the serrver
 const PORT=process.env.PORT || 3000


 server.listen(PORT,()=>{
    console.log("server is successfully runnning in",PORT)
 })