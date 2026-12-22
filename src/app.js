require('dotenv');

const express = require('express');
const pool = require('./config/db');

const app = express();
app.use(express.json());

app.get('/health',async(req,res)=>{
    try{
        await pool.query('SELECT 1');
        return res.status(200).json({status : 'ok',database : 'connected'});
    }catch(error){
        return res.status(500).json({status : 'error',message : error.message});
    }
});

module.exports = app;