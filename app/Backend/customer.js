const express=require('express');
const cors=require("cors");
const mysql=require('mysql2');
const app=express();
app.use(cors());
app.use(express.json());
;

app.listen(4000,()=>{
    console.log("sever listened on port:http://localhost:4000")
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
app.post("/insertuser",(req,res)=>{

    const{name,phonenumber,address}=req.body;
db.query("INSERT INTO cus_mng (name,phonenumber,address)VALUES(?,?,?)",
    [name,phonenumber,address],(err,result)=>{
    if(err){
        console.log("insert fail",err)
          
  res.status(500).json({error:"Insert failed"})
      
    }
    else{
        res.json({message:"inserted"}) 
    }
}
)})

app.delete("/delete/:name",(req,res)=>{
    const{name}=req.params;
    db.query("DELETE FROM cus_mng WHERE name=?",[name],(err,result)=>{
        if(err){
            console.log('delete fail',err)
             res.status(500).json({ error: err.message });
        }
        else{
            res.json({result})
        }
    })
})

app.get("/users",(req,res)=>{

    db.query("SELECT * FROM cus_mng",(err,result)=>{
        if(err){
            console.log("retrieve fail",err);
            res.status(500).send(err);

        }
        else{
             res.json(result);
        }
    })
})
