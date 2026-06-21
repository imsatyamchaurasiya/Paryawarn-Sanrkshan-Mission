import { pgTable, serial, text, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const levelEnum = pgEnum("registration_level", ["national", "state", "district", "block"]);
export const statusEnum = pgEnum("registration_status", ["pending", "approved", "rejected"]);

export const registrationsTable = pgTable("registrations", {
  id: serial("id").primaryKey(),
  registrationId: text("registration_id").notNull().unique(),
  level: levelEnum("level").notNull(),
  name: text("name").notNull(),
  fatherOrHusbandName: text("father_or_husband_name").notNull(),
  address: text("address").notNull(),
  mobile1: text("mobile1").notNull(),
  mobile2: text("mobile2"),
  whatsapp: text("whatsapp"),
  education: text("education").notNull(),
  experience: text("experience"),
  aadhaar: text("aadhaar"),
  pan: text("pan"),
  bankName: text("bank_name"),
  accountNumber: text("account_number"),
  ifscCode: text("ifsc_code"),
  status: statusEnum("status").notNull().default("pending"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertRegistrationSchema = createInsertSchema(registrationsTable).omit({
  id: true,
  registrationId: true,
  status: true,
  createdAt: true,
});

export type InsertRegistration = z.infer<typeof insertRegistrationSchema>;
export type Registration = typeof registrationsTable.$inferSelect;
