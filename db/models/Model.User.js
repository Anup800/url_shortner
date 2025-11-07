
  import { } from "drizzle-orm/gel-core";
  import {  uuid,integer, pgTable, varchar, text } from "drizzle-orm/pg-core";


export const userTable = pgTable("users", {
    id: uuid("id").primaryKey()
    .defaultRandom(),
    name: varchar({ length: 255 }).notNull(),
    age: integer().notNull(),
    email: varchar({ length: 255 }).notNull().unique(),
    password :text().notNull(),
    salt : text().notNull(),

  });

  export default userTable;