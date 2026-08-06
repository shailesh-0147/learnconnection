const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/addStudent",(req,res)=>{

    const {name,email,age}=req.body;

    const sql="INSERT INTO students(name,email,age) VALUES(?,?,?)";

    db.query(sql,[name,email,age],(err,result)=>{

        if(err){

            return res.json({
                message:"Database Error"
            });

        }

        res.json({
            message:"Student Added Successfully"
        });

    });

});

app.listen(3000,()=>{

    console.log("Server Running");

});