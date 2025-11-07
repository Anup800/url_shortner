import { timeStamp } from "console";
import { uuid, } from "drizzle-orm/pg-core";
import { integer, pgTable, varchar, text ,timestamp} from "drizzle-orm/pg-core";
import userTable  from "./Model.User.js";

export const urlsTable = pgTable("urls", {
    id: uuid().primaryKey().defaultRandom(),
    shortCode: varchar("code",{ length: 255 }).notNull().unique(),
    targetUrl: text("target_url").notNull(),

    userId : uuid("user_id").references(()=>userTable.id).notNull(),

    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').$onUpdate(()=> new Date()),
    });
