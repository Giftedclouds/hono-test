// import jwt from 'jsonwebtoken'
import { decode,sign,verify } from 'hono/jwt';
import * as dotenv from 'dotenv';
dotenv.config();



// jwt generate
 export const generateToken = () => {
  const payload = { 'jwt_':String };
  const accessToken = sign(payload, process.env.JWT_SECRET as string);

  return accessToken;
}

export const verifyToken = () => {

  const decoded = verify('jwt_', process.env.JWT_SECRET as string);
  return decoded;
}



