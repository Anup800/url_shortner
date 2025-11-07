import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
const db = drizzle(process.env.DATABASE_URL);
export {userTable} from './Model.User.js';
export {urlsTable} from './Model.urls.js';


export default db;
