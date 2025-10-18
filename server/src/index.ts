import { Hono } from 'hono'
import { auth, } from './routes/auth.route';
import  crud  from './routes/crud.route';
import * as dotenv from 'dotenv';
import { logger } from 'hono/logger';
import { cors } from 'hono/cors';
import { dbconnect } from './mongodb/db';
import { UserModel } from './mongodb/mongodb.schema';


dotenv.config();




const app = new Hono()


app.use(logger())
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE'],
 credentials: true,
  }
))
  

dbconnect();
app.route("/",auth)
app.route("/",crud)



app.get('/',async (c) => {
  const data = await UserModel.find();
  return c.json({data})
})

app.onError((err, c) => {
  
  return c.json({ message: 'Internal Server Error' }, 500);
})

export default {
  port: 8000,
  fetch: app.fetch,
}
