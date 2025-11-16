import { pgTable, text, serial, timestamp, integer as pgInteger, boolean as pgBoolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Users table for potential authentication
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Projects table to store portfolio projects
export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  demoUrl: text("demo_url"),
  githubUrl: text("github_url").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  userId: pgInteger("user_id").references(() => users.id),
});

// Technologies table for project technologies
export const technologies = pgTable("technologies", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
});

// Junction table for project technologies
export const projectTechnologies = pgTable("project_technologies", {
  id: serial("id").primaryKey(),
  projectId: pgInteger("project_id").references(() => projects.id).notNull(),
  technologyId: pgInteger("technology_id").references(() => technologies.id).notNull(),
});

// Messages table for contact form submissions
export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  isRead: pgBoolean("is_read").default(false),
});

// Define relations
export const usersRelations = relations(users, (helpers: any) => ({
  projects: helpers.many(projects)
}));

export const projectsRelations = relations(projects, (helpers: any) => ({
  user: helpers.one(users, {
    fields: [projects.userId],
    references: [users.id]
  }),
  technologies: helpers.many(projectTechnologies)
}));

export const technologiesRelations = relations(technologies, (helpers: any) => ({
  projects: helpers.many(projectTechnologies)
}));

export const projectTechnologiesRelations = relations(projectTechnologies, (helpers: any) => ({
  project: helpers.one(projects, {
    fields: [projectTechnologies.projectId],
    references: [projects.id]
  }),
  technology: helpers.one(technologies, {
    fields: [projectTechnologies.technologyId],
    references: [technologies.id]
  })
}));

// Create insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  email: true,
});

export const insertProjectSchema = createInsertSchema(projects).pick({
  title: true,
  description: true,
  imageUrl: true,
  demoUrl: true,
  githubUrl: true,
  userId: true,
});

export const insertTechnologySchema = createInsertSchema(technologies).pick({
  name: true,
});

export const insertProjectTechnologySchema = createInsertSchema(projectTechnologies).pick({
  projectId: true,
  technologyId: true,
});

export const insertMessageSchema = createInsertSchema(messages).pick({
  name: true,
  email: true,
  message: true,
});

// Type definitions
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Project = typeof projects.$inferSelect;

export type InsertTechnology = z.infer<typeof insertTechnologySchema>;
export type Technology = typeof technologies.$inferSelect;

export type InsertProjectTechnology = z.infer<typeof insertProjectTechnologySchema>;
export type ProjectTechnology = typeof projectTechnologies.$inferSelect;

export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type Message = typeof messages.$inferSelect;
