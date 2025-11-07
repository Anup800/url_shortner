
import crypto, { createHmac } from 'crypto';
import { signUpPostRequestBodySchema } from '../validations/request.validation.js';
import db, {userTable} from '../db/models/index.js';
import { eq } from 'drizzle-orm';



const generateHashedPassword = async (password,userSalt = undefined) => {
const salt = userSalt ?? crypto.randomBytes(16).toString('hex');
    const hashedPasword = createHmac('sha256', salt).update(password).digest('hex');
    console.log("Generated hashed password:");
    return {salt, password : hashedPasword};
}

const getUserByEmail = async (email) => {
    const existingUser = await db.select({
        id : userTable.id,
        name : userTable.name,
        email : userTable.email,
        age : userTable.age,
        password : userTable.password,
        salt : userTable.salt,
    }
        ).from(userTable).
    where(eq(userTable.email,email));
    return existingUser[0];
}

const insertIntoUserTable = async (name, age, email, password, salt ) => {
    console.log("Inserting user into database:", {name, age, email});
const [newUser] = await db.insert(userTable).values({
        name,
        age,
        email,
        password,
        salt ,
    }).returning({ id: userTable.id});
    console.log(newUser);
    return newUser;
}

const validateSignUpData = async  (req,res)=>{
    console.log("Validating sign-up data:", req.body);

    const validationResult= await signUpPostRequestBodySchema.safeParseAsync(req.body);
        if(validationResult.success === false){
            return res.status(400).send(validationResult.error.status);
        }
        console.log("here I am after validation");
    const {name, age, email, password} = validationResult.data ;
    const existingUser = await getUserByEmail(email);
       
    if(existingUser){
        return res.status(400).send(`User with this email ${email}already exists`);
    }
    
    return validationResult.data;
}
export  {generateHashedPassword,insertIntoUserTable,validateSignUpData,getUserByEmail};