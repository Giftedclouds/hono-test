import { Hono } from 'hono'
import { PrismaClient } from './generated/prisma';
import withPrisma from './lib/prisma'
import { auth, } from './routes/auth.route';
import { crud } from './routes/crud.route';
import * as dotenv from 'dotenv';
import { logger } from 'hono/logger';
import { cors } from 'hono/cors';


dotenv.config();

type ContextWithPrisma = {
  Variables: {
    prisma: PrismaClient;
  };
};


const app = new Hono<ContextWithPrisma>()


app.use(logger())
app.use('/crud/*',cors({
  origin: process.env.CORS_ORIGIN || '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE'],
 credentials: true,
}
  
))

app.route("/",auth)
app.route("/",crud)



app.get('/', withPrisma,async (c) => {
   const prisma = c.get('prisma');
  const data = await prisma.user.findMany();
  return c.json({data})
})



export default {
  port: 8000,
  fetch: app.fetch,
}
