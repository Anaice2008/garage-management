const express=require('express');
const cors=require("cors");
const mysql=require('mysql2');
const app=express();
app.use(cors());
app.use(express.json());

app.listen(5000,()=>{
    console.log("sever listened on port:http://localhost:5000")
})
const db=mysql.createConnection({
    host:"localhost",
    password:"",
    user:"root",
    database:"Garage_db"}
)
db.connect((err)=>{
     if(err){
       console.log("database connection fail",err)
   }
    else{
       console.log("database connection correct")
    }
 } )
app.post("/insert",(req,res)=>{

    const{platenumber,model,cus_mng_name}=req.body;
db.query("INSERT INTO vehc_mng (platenumber,model,cus_mng_name)VALUES(?,?,?)",
    [platenumber,model,cus_mng_name],(err,result)=>{
    if(err){
        console.log("insert fail",err)
    }
    else{
        res.json({message:"inserted"}) 
    }
}
)})

app.get("/retrieve",(req,res)=>{

    db.query("SELECT * FROM vehc_mng",(err,result)=>{
        if(err){
            console.log("retrieve fail",err);
            res.status(500).send(err);

        }
        else{
             res.json(result);
        }
    })
})

app.delete("/delete/:id",(req,res)=>{
    const{id}=req.params;
    db.query("DELETE FROM vehc_mng WHERE id=?",[id],(err,result)=>{
        if(err){
            console.log("delete fail",err)
            res.status(500).json({error:err.message});
        }
        else{
            res.json(result);
    
        }
    })
})