import { Hono } from "hono"
import withPrisma from '../lib/prisma'
import {generateToken} from '../jwt/jwt'
import  { setCookie} from 'hono/cookie'
import {UserModel} from "../mongodb/mongodb.schema"
import {v4 as uuidv4} from 'uuid'


import * as dotenv from 'dotenv';
dotenv.config();



export const auth = new Hono()

// get all route
// auth.get("/auth",withPrisma, async (c) => {
//  const prisma = c.get('prisma');
//   const data = await prisma.user.findMany();
//   return c.json({data})
// } )

auth.get("/auth", async (c) => {
 
 const user = await UserModel.find()
    return c.json({user}, 200)
} )
  
 

// create user
auth.post("/auth", async (c) => {
   
   const d = await c.req.json() 
  
  if (!d) { return c.json({ error: 'username and password required'}, 400)}


  // use bcrypt
const bcryptHash = await Bun.password.hash(d.password, {
  algorithm: "bcrypt",
  cost: 10, // number between 4-31
});


  const userUuid = uuidv4();  
  const user = new UserModel ({ userId:userUuid, username: d.username,password: bcryptHash,})
  
  try {
    await user.save()
  } catch (error) {
    return c.json({ message: 'Error creating user', error }, 500);
  }

 const token = await generateToken()

 setCookie(c,'jwt_cookie' , token, {
  httpOnly: true,
  secure: true,
  sameSite: 'Lax',
  maxAge: 7 * 24 * 60 * 60,})



  // const { password, ...safeUser } = user

  return c.json(user,201)
} )


// user login
auth.post("/auth/login", async (c) => {
   const d = await c.req.json()
  
    const token = await generateToken()
 
    setCookie(c, 'jwt' , token, {
  httpOnly: true,
  secure: true,
  sameSite: 'Lax',
  maxAge: 7 * 24 * 60 * 60,})

// bcrypt verify
   const hash = await Bun.password.hash(d.password);
   const isMatch = await Bun.password.verify(d.password, hash)
  //  console.log({isMatch})
  
      
    //   const x  = c.req.header();
    //  console.log({x})

   if (isMatch ) {
    const user = await UserModel.find({username: d.username}).lean()
    return c.json({user})

  } else {
    return c.json({error: 'Invalid username or password'}, 401)
  }
} ) 


// delete user
auth.delete("/auth", async (c) => {
  const d = await c.req.json()
  const data = await UserModel.deleteOne({username: d.username}).lean();
  return c.json({msg: `${d.username} has been deleted`})
} )


// update username
auth.put("/auth/changeUsername/:username/:updatedName", async (c) => {
  const {username, updatedName} =  c.req.param()
    
        const data = await UserModel.updateOne({username:username},{ username: updatedName });
      
  return c.json({msg: `${username} has been updated to ${updatedName}`})
} )



// update username
auth.put("/auth/changePassword", async (c) => {
  const d = await c.req.json()
    
  // use bcrypt
  const bcryptHash = await Bun.password.hash(d.password, {
  algorithm: "bcrypt",
  cost: 10, 
});
  const data = await UserModel.updateOne({username: d.username},{ password: bcryptHash });
  return c.json({msg: `${d.password} has been updated`})
} )  