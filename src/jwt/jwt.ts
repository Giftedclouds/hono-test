import jwt from 'jsonwebtoken'
import { decode,sign,verify } from 'hono/jwt';
import * as dotenv from 'dotenv';
dotenv.config();



// jwt generate
 export const generateToken = (username:string) => {
  
  const accessToken =  sign({username}, process.env.JWT_SECRET as string);

  return accessToken;
}





// export const tokenCheck  = async (req:Context, username:string) => {
//   const d =  req
//   const accessToken = await  d.req.["jwt"]

//   if (!accessToken) { 
//     console.log({accessToken})
//     return  generateToken(username);
//   } 
    
  
// }