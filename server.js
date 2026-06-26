const express = require("express");

const app = express();


app.use(express.json());


const studentRoutes = require("./routes/studentRoutes");


app.get("/", (req,res)=>{

    res.send("Backend API is running 🚀");

});


app.use("/students", studentRoutes);



app.listen(3000,()=>{

    console.log("Server running on port 3000");

});