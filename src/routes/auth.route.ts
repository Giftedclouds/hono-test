import { Hono } from "hono"
import withPrisma from '../lib/prisma'
import { PrismaClient } from '../generated/prisma';
// import bcrypt from 'bcrypt'
import {generateToken} from '../jwt/jwt'
import  {setCookie} from 'hono/cookie'


import * as dotenv from 'dotenv';
dotenv.config();

type ContextWithPrisma = {
  Variables: {
    prisma: PrismaClient;
  };
};

export const auth = new Hono<ContextWithPrisma>()

// get all route
auth.get("/auth",withPrisma, async (c) => {
 const prisma = c.get('prisma');
  const data = await prisma.user.findMany();
  return c.json({data})
} )
  
// create user
auth.post("/auth",withPrisma, async (c) => {
   const prisma = c.get('prisma');
   const d = await c.req.json() 
  
  if (!d) { return c.json({ error: 'username and password required'}, 400)}

  // const p = String(d.password)

  

  const user =await prisma.user.create({
    data: {
    username: d.username,
    password: d.password,
  },
  })

 const token = await generateToken(user.username)
 

setCookie(c, 'token', token, {
  httpOnly: true,
  secure: true,
  sameSite: 'Lax',
  maxAge: 7 * 24 * 60 * 60,})

  const { password, ...safeUser } = user

  return c.json({user:safeUser})
} )


// user login
auth.post("/auth/login",withPrisma, async (c) => {
   const prisma = c.get('prisma');
   const d = await c.req.json()
  
  if (!d?.username || !d?.password) { return c.json({ error: 'username and password required'}, 400)}

  // const p = String(d.username)
const user = await prisma.user.findUnique({ where: {username: d.username}})
  
 

 
} )

auth.delete("/auth",withPrisma, async (c) => {
 const prisma = c.get('prisma');
  const d = await c.req.json()
  const data = await prisma.user.delete({
    where: {username: d.username}
  });
  return c.json({msg: `${d.username} has been deleted`})
} )

auth.put("/auth",withPrisma, async (c) => {
 const prisma = c.get('prisma');
  const d = await c.req.json()
  const data = await prisma.user.update({
    where: {id: d.id},
    data: { username: d.username } 
  });
  return c.json({msg: `${d.username} has been updated`})
} )
