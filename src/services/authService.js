const authRepo = require('../repositories/authRepo');
const  crypto = require('crypto');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

function createError(message,statusCode){
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
}

async function register({name,email,password}){

    if((!name || name.trim() === '')) throw createError("Name must not be  empty.",400);
    if(!email ||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw createError("Incorrect Format Email",400);
    if((!password)) throw createError("Pasword must not be empty.",400);
    if((password.length < 6)) throw createError("Password must longer than 6.",400);
    if(await authRepo.findUserByEmail(email)) throw createError("Email already exists",409);

    const id = crypto.randomUUID();
    const password_hash = await bcrypt.hash(password,10);

    return await authRepo.register({id,name,email,password_hash});
}

async function login({email,password}) {
    if (!email || !email.trim() || !password || !password.trim()) throw createError('Email and password are required.',400);

    const getUser = await authRepo.findUserByEmail(email);
    if(!getUser)throw createError("Invalid Email or Password !!!",401);

    const isMatch = await bcrypt.compare(password,getUser.password_hash);
    if(!isMatch)throw createError("Invalid Email or Password !!!",401);

    const data = {id : getUser.id,name : getUser.name,email : getUser.email};
    const token = jwt.sign(data, process.env.JWT_SECRET,{expiresIn : process.env.JWT_EXPIRES_IN || '7d'});
    return{
        token : token,
        user : data
    };
}

async function getMe(user_id) {
    const getUser = await authRepo.findUserById(user_id);
    if(!getUser)throw("User not found.",404);
    return getUser;
}
module.exports = {register,login,getMe};