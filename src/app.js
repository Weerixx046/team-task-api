require('dotenv').config();

const express = require('express');
const pool = require('./config/db');

const app = express();
app.use(express.json());

const authRoutes = require('../src/routes/authRoutes');
app.use('/api/auth',authRoutes);

app.get('/health',async(req,res)=>{
    try{
        await pool.query('SELECT 1');
        return res.status(200).json({status : 'ok',database : 'connected'});
    }catch(error){
        return res.status(500).json({status : 'error',message : error.message});
    }
});

module.exports = app;