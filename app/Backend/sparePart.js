const express=require('express');
const cors=require("cors");
const mysql=require('mysql2');
const app=express();
app.use(cors());
app.use(express.json());

app.listen(3001,()=>{console.log("server listened on port:3001 ")})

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


app.post('/sparepart',(req,res)=>{
    const{partName,quantity,price}=req.body;
    const TotalAmount=price*quantity; 

    db.query("INSERT INTO  spareparts(partName,quantity,price) VALUES(?,?,?)",[partName,quantity,price],(err,result) =>{
    if(err){
    console.log('insert fail',err)
    
    }

    else{
    res.json({id:result.insertId,TotalAmount})
    }
            });

        });

    app.get('/sparePart',(req,res)=>{
        db.query("SELECT * FROM spareparts",(err,rows)=>{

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

    db.query("DELETE FROM  spareparts WHERE id=?",[id],(err,result)=>{

        if(err){
            console.log("delete fail",err);
            res.status(500).json({err:"delete doesn't work"});
        }

        else{
            res.json({message:"success to delete"});
        }
    })

})
