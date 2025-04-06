import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMessageSchema } from "../shared/schema";
import { z } from "zod";
import { chatRequestSchema, generateChatResponse } from "./chatbot";

export async function registerRoutes(app: Express): Promise<Server> {
  // GitHub Projects API proxy
  app.get('/api/github/:username/repos', async (req, res) => {
    try {
      const { username } = req.params;
      const response = await fetch(`https://api.github.com/users/${username}/repos`);
      
      if (!response.ok) {
        throw new Error(`GitHub API responded with ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error('Error fetching GitHub repos:', error);
      res.status(500).json({ 
        error: 'Failed to fetch GitHub repositories',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Contact form submission
  app.post('/api/contact', async (req: Request, res: Response) => {
    try {
      // Validate request body with Zod schema
      const validatedData = insertMessageSchema.parse(req.body);
      
      // Save message to database
      const message = await storage.createMessage(validatedData);
      
      res.status(201).json({
        success: true,
        message: 'Message received successfully',
        data: message
      });
    } catch (error) {
      console.error('Error processing contact form submission:', error);
      
      // Handle validation errors
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          error: 'Invalid form data',
          details: error.errors
        });
      }
      
      res.status(500).json({
        error: 'Failed to process contact form submission',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Get all messages (could be used in an admin panel)
  app.get('/api/messages', async (_req: Request, res: Response) => {
    try {
      const messages = await storage.getMessages();
      res.json(messages);
    } catch (error) {
      console.error('Error fetching messages:', error);
      res.status(500).json({
        error: 'Failed to fetch messages',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });
  
  // Mark a message as read
  app.post('/api/messages/:id/read', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id, 10);
      
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid message ID' });
      }
      
      // Check if message exists
      const message = await storage.getMessage(id);
      if (!message) {
        return res.status(404).json({ error: 'Message not found' });
      }
      
      // Mark message as read
      await storage.markMessageAsRead(id);
      
      res.json({
        success: true,
        message: 'Message marked as read'
      });
    } catch (error) {
      console.error('Error marking message as read:', error);
      res.status(500).json({
        error: 'Failed to mark message as read',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });
  
  // AI Chatbot endpoint
  app.post('/api/chat', async (req: Request, res: Response) => {
    try {
      // Validate incoming request
      const { message, conversationHistory } = chatRequestSchema.parse(req.body);
      
      // Generate AI response
      const response = await generateChatResponse(message, conversationHistory);
      
      // Return the response
      res.json({ 
        response, 
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error in chat endpoint:', error);
      
      // Handle validation errors
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          error: 'Invalid chat request',
          details: error.errors
        });
      }
      
      res.status(500).json({ 
        error: 'Houston, we have a problem with the AI communication systems!',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }

  // Admin authentication endpoint
  app.post('/api/admin/auth', async (req: Request, res: Response) => {
    try {
      const { password } = req.body;
      const adminPassword = process.env.ADMIN_PASSWORD;
      
      if (!adminPassword) {
        console.log('Admin password not configured in environment');
        return res.status(500).json({ 
          error: 'Admin password not configured' 
        });
      }
      
      console.log('Authenticating with password:', password);
      const isValid = password === adminPassword;
      
      res.json({
        success: isValid,
        message: isValid ? 'Authentication successful' : 'Invalid password'
      });
    } catch (error) {
      console.error('Error in admin authentication:', error);
      res.status(500).json({
        error: 'Authentication failed',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  });

  const httpServer = createServer(app);

  return httpServer;
}
