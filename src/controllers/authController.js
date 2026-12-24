const authService = require('../services/authService');

async function register(req,res) {
    try{
        const result = await authService.register(req.body);
        return res.status(201).json({user : result});
    }catch(error){
        return res.status(error.statusCode || 500 ).json({message : error.message});
    }
}

async function login(req,res) {
    try{
        const result = await authService.login(req.body);
        return res.status(200).json({result : result});
    }catch(error){
        return res.status(error.statusCode || 500).json({message : error.message});
    }
}

async function getMe(req,res) {
    try{
        const user = await authService.getMe(req.user.id);
        return res.status(200).json({user : user});
    }catch(error){
        return  res.status(error.statusCode || 500).json({message : error.message});
    }
}
module.exports ={register,login,getMe};