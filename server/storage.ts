import { 
  users, messages, projects, technologies, projectTechnologies,
  type User, type InsertUser, type Message, type InsertMessage,
  type Project, type InsertProject, type Technology, type InsertTechnology,
  type ProjectTechnology, type InsertProjectTechnology
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Message methods
  createMessage(message: InsertMessage): Promise<Message>;
  getMessages(): Promise<Message[]>;
  getMessage(id: number): Promise<Message | undefined>;
  markMessageAsRead(id: number): Promise<void>;
  
  // Project methods
  getProjects(): Promise<Project[]>;
  getProject(id: number): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  
  // Technology methods
  getTechnologies(): Promise<Technology[]>;
  getTechnology(id: number): Promise<Technology | undefined>;
  createTechnology(technology: InsertTechnology): Promise<Technology>;
  
  // Project Technology methods
  addTechnologyToProject(projectTechnology: InsertProjectTechnology): Promise<ProjectTechnology>;
  getProjectTechnologies(projectId: number): Promise<ProjectTechnology[]>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Message methods
  async createMessage(message: InsertMessage): Promise<Message> {
    const [newMessage] = await db.insert(messages).values(message).returning();
    return newMessage;
  }

  async getMessages(): Promise<Message[]> {
    return await db.select().from(messages).orderBy(messages.createdAt);
  }

  async getMessage(id: number): Promise<Message | undefined> {
    const [message] = await db.select().from(messages).where(eq(messages.id, id));
    return message;
  }

  async markMessageAsRead(id: number): Promise<void> {
    await db.update(messages)
      .set({ isRead: true })
      .where(eq(messages.id, id));
  }

  // Project methods
  async getProjects(): Promise<Project[]> {
    return await db.select().from(projects);
  }

  async getProject(id: number): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project;
  }

  async createProject(project: InsertProject): Promise<Project> {
    const [newProject] = await db.insert(projects).values(project).returning();
    return newProject;
  }

  // Technology methods
  async getTechnologies(): Promise<Technology[]> {
    return await db.select().from(technologies);
  }

  async getTechnology(id: number): Promise<Technology | undefined> {
    const [technology] = await db.select().from(technologies).where(eq(technologies.id, id));
    return technology;
  }

  async createTechnology(technology: InsertTechnology): Promise<Technology> {
    const [newTechnology] = await db.insert(technologies).values(technology).returning();
    return newTechnology;
  }

  // Project Technology methods
  async addTechnologyToProject(projectTechnology: InsertProjectTechnology): Promise<ProjectTechnology> {
    const [newProjectTechnology] = await db.insert(projectTechnologies).values(projectTechnology).returning();
    return newProjectTechnology;
  }

  async getProjectTechnologies(projectId: number): Promise<ProjectTechnology[]> {
    return await db.select()
      .from(projectTechnologies)
      .where(eq(projectTechnologies.projectId, projectId));
  }
}

export const storage = new DatabaseStorage();
