const {Client} = require('pg');
const express = require('express');

const app = express();
app.use(express.json())

const con = new Client({
    host:"localhost",
    user:"postgres",
    port:5432,
    password:"gasanashema",
    database:"pernCrud"
});

con.connect().then(()=>console.log('connected'));

app.post('/postData',(req,res)=>{

    const {name,id}=req.body;

    const insert_query = "INSERT INTO demotable (name,id) VALUES($1,$2)";

    con.query(insert_query,[name,id],(err,result)=>{
        if(err){
            res.send(err);
        }else{
            console.log(result)
            res.send("Posted Data")
        }
    })

});

app.get('/fetchData',(_,res)=>{
    const fetch_query = "SELECT * FROM demotable";
    con.query(fetch_query,(err,result)=>{
        if(err){
            res.send(err)
        }else{
            res.send(result.rows)
        }
    })
})

app.get('/fetchById/:id',(req,res)=>{
    const id = req.params.id;

    const fetch_query = "SELECT * FROM demotable WHERE id = $1";

    con.query(fetch_query,[id],(err,result)=>{
        if(err){
            res.send(err)
        }else{
            res.send(result.rows)
        }
    })
})

app.put('/update/:id',(req,res)=>{
    const id = req.params.id;

    const name = req.body.name;

    const up_query = "UPDATE demotable SET name= $1 WHERE id = $2";

    con.query(up_query,[name,id],(err,result)=>{
        if(err){
            res.send(err);
        }else{
            res.send("Updated")
        }
    })
})

app.delete('/delete/id',(req,res)=>{
    const id = req.params.id;

    const delete_q = 'DELETE FROM demotable WHERE id = $1';
    con.query(delete_q,[id],(err,result)=>{
        if(err){
            res.send(err);
        }else{
            res.send('Deleted')
        }
    })
})
app.listen(3000,()=>{
    console.log('server is running')
})