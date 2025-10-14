import { Hono } from "hono"
import withPrisma from '../lib/prisma'


export const crud = new Hono()
crud.get("/crud",withPrisma, (c) => c.text('crud get method') )
crud.post("/crud",withPrisma, (c) => c.text('crud post method') )