const express=require('express');
const cors=require("cors");
const mysql=require('mysql2');
const app=express();
app.use(cors());
app.use(express.json());

const PORT=6000;
app.use(cors());
app.listen(PORT,()=>{`server listened on port:${PORT} `})

const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'Garage_db'
}) ;


db.connect((err)=>{

    if(err){
        console.log('database connection fail',err)
    }

    else{
        console.log("database connection correct")
    }
})


app.post('/insert',(req,res)=>{
  const{jobcard_id,service_id}=req.body;
    db.query("INSERT INTO jobcard_service (jobcard_id,service_id) VALUES(?,?)",[jobcard_id,service_id], (err,result)=>{

    

    if(err){
    console.log('insert fail',err)
    res.status(500).json({err:'insert not correct'});
    }

    else{
    res.json({message:"insert correct"})
    }
            });

        });

    app.get('/retrieve',(req,res)=>{
        db.query("SELECT * FROM jobcard_service",(err,rows)=>{

            if(err){
                res.status(500).json({err:"select doesn't work"});
                console.log('insert fail',err)
            }

            else{
                res.json(rows);
            }

        });

        
    })        

app.delete('/remove',(req,res)=>{

    const{id}=req.params;

    db.query("DELETE FROM jobcard_service WHERE id=?",[id],(err)=>{

        if(err){
            console.log("delete fail",err);
            res.status(500).json({err:"delete doesn't work"});
        }

        else{
            res.json({message:"success to delete"});
        }
    })

})
