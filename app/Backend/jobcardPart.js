const express=require('express');
const cors=require("cors");
const mysql=require('mysql2');
const app=express();
app.use(cors());
app.use(express.json());

const PORT=9000;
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


app.post('/jobcard',(req,res)=>{
    const{quantityUsed,jobcad_id,spareParts_name}=req.body;
    db.query("INSERT INTO jobcardparts(quantityUsed,jobcad_id,spareParts_name) VALUES(?,?,?)",[quantityUsed,jobcad_id,spareParts_name],(err,result)=>{
    if(err){
    console.log('insert fail',err)
   
    }

    else{
    res.json({id:result.insertId,totalAmount})
    }
            });

        });

    app.get('/jobcards',(req,res)=>{
        db.query("SELECT * FROM jobcardparts",(err,rows)=>{

            if(err){
                res.status(500).json({err:"select doesn't work"});
                console.log('insert fail',err)
            }

            else{
                res.json(rows);
            }

        });

        
    })        

app.delete('/remove/:id',(req,res)=>{

    const{id}=req.params;

    db.query("DELETE FROM jobcardparts WHERE id=?",[id],(err)=>{

        if(err){
            console.log("delete fail",err);
            res.status(500).json({err:"delete doesn't work"});
        }

        else{
            res.json({message:"success to delete"});
        }
    })

})
