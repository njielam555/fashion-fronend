const express = require("express");
const cors = require('cors');
const app = express ();

const connect = require("./utillties/connect-db")
const router =require("./routes/route");

//connect to db
void (() =>{
    try {
        connect()
        console.log("connect db");
    } catch(error) {
        console.log("db is not connected");
    }

})()

// void (()=>{
//     try{
//         connect()
//         console.log("connec db")
//     }catch{
//         console.log("db is not coonected")
//     }
// }

// )
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}))

 app.use("/api" , router);


module.exports = app;









