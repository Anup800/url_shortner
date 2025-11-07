import { pgTable, unique, check, uuid, varchar, integer, text, timestamp } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const users = pgTable("users", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	name: varchar({ length: 255 }).notNull(),
	age: integer().notNull(),
	email: varchar({ length: 255 }).notNull(),
	password: text().notNull(),
	salt: text().notNull(),
}, (table) => [
	unique("users_email_unique").on(table.email),
	check("users_id_not_null", sql`NOT NULL id`),
	check("users_name_not_null", sql`NOT NULL name`),
	check("users_age_not_null", sql`NOT NULL age`),
	check("users_email_not_null", sql`NOT NULL email`),
	check("users_password_not_null", sql`NOT NULL password`),
	check("users_salt_not_null", sql`NOT NULL salt`),
]);

export const urls = pgTable("urls", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	code: varchar({ length: 255 }).notNull(),
	targetUrl: text("target_url").notNull(),
	userId: uuid("user_id").notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
}, (table) => [
	unique("urls_code_unique").on(table.code),
	check("urls_id_not_null", sql`NOT NULL id`),
	check("urls_code_not_null", sql`NOT NULL code`),
	check("urls_target_url_not_null", sql`NOT NULL target_url`),
	check("urls_user_id_not_null", sql`NOT NULL user_id`),
	check("urls_created_at_not_null", sql`NOT NULL created_at`),
]);
