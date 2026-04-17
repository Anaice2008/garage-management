const express=require('express');
const app=express();
const cors=require("cors");
const mysql=require ("mysql2");
app.use(express.json());
app.use(cors());

app.listen(2000,()=>{
    console.log("sever listened on port:http://localhost:2000")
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

 


app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
db.query("SELECT * FROM login WHERE email ='email' AND password='password' ",(err,result)=>{
    
    if(err){
      console.log("login fail",err);
    }

    else{
      res.json(result);
    }

})
  // if (email === "ganza@gmail.com" && password === "1234") {
  //   res.status(200).json({ message: "Login successful" });
  // } else {
  //   res.status(401).json({ message: "Invalid credentials" });
  // }
});



