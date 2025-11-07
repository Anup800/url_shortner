import express from 'express';
import {generateHashedPassword,insertIntoUserTable,validateSignUpData,getUserByEmail }from '../utils/userServices.js';
import { get } from 'http';
import jwt from 'jsonwebtoken';
import { generateToken } from '../utils/jwtToken.js';
import { authMiddleware } from '../middlewares/authmiddleware.js';
import db,{userTable} from '../db/models/index.js';

const userRouter = express.Router();  

userRouter.get('/getusers',authMiddleware, async (req, res) => {
    const users = await db.select().from(userTable);
    res.status(200).json({users});
});


 userRouter.post('/signup', async (req, res) => {
    
    const {name, age, email, password} =await validateSignUpData(req, res);
    console.log (password);
    const {salt,password: hashedPasword} = await generateHashedPassword(password);
  
    const newUser = await insertIntoUserTable( name, age, email, hashedPasword, salt );
    
      
    
    res.status(201).send(`User created with ID: ${newUser}`);
   
}

);
userRouter.post('/login', async (req, res) => {
    const user = await getUserByEmail(req.body.email);
    const {salt, password : hashedPassword} = await generateHashedPassword(req.body.password, user.salt);
    if(hashedPassword === user.password){

        const token = generateToken(user);
        res.status(200).send(`Login successful and token: ${token}` );
    }
    else{
        res.status(401).send('Invalid credentials');
    }

   
});
export default userRouter;