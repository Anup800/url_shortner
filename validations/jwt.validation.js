import jwt from 'jsonwebtoken';
import {z} from 'zod';


export const userJwtValidationSchema = z.object({
    id : z.string(),
    email : z.email()
});

