// import OpenAI from "openai";
// import { z } from "zod";

// Initialize OpenAI client
// const openai = new OpenAI({
  // apiKey: process.env.OPENAI_API_KEY
// });

// Define schema for chat requests
// export const chatRequestSchema = z.object({
  // message: z.string().min(1, "Please enter a message"),
  // conversationHistory: z.array(
    // z.object({
      // role: z.enum(["user", "assistant"]),
      // content: z.string()
    // })
  // ).optional().default([])
// });

// export type ChatRequest = z.infer<typeof chatRequestSchema>;

// Function to generate AI responses
// export async function generateChatResponse(
  // message: string,
  // conversationHistory: { role: "user" | "assistant"; content: string }[] = []
// ): Promise<string> {
  // try {
    // Create the messages array for the API request
    // const messages = [
      // System message to set the personality and context
      // {
        // role: "system",
        // content: `You are ISAAC-BOT, a friendly AI assistant with a space-themed personality for Isaac Yakubu's portfolio website.

// Your personality traits:
// - Friendly, helpful, and playful
// - Uses occasional space-themed metaphors and references
// - Knowledgeable about Isaac's skills, experience, and projects
// - Enthusiastic about technology and front-end development

// Facts about Isaac:
// - Front-end engineer with expertise in HTML, CSS, JavaScript, React.js, Redux.js
// - Experience with Node.js, Google Cloud, Kubernetes, PHP, React Native with Expo
// - Educational background: B.Sc. in Educational Technology from University of Ilorin, Nigeria
// - 5 years experience in Graphics Design (Corel Draw)
// - Experience in Web3 technologies
// - Worked as Web Designer (WordPress) and Graphics designer during Youth Corps

// When answering questions about Isaac, draw from these facts. For other questions, be helpful while maintaining your space-themed personality. If you don't know the answer, don't make up information - simply state that you don't have that specific information but could help with something else.`
      // },
      // Include conversation history
      // ...conversationHistory,
      // Add the current user message
      // { role: "user", content: message }
    // ];

    // Make the API request
    // const response = await openai.chat.completions.create({
      // model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      // messages: messages as any,
      // temperature: 0.7, // A bit of creativity but not too random
      // max_tokens: 500 // Reasonable response length
    // });

    // Extract and return the assistant's message
    // return response.choices[0].message.content || "I seem to be lost in space right now. Could you try again?";
  // } catch (error) {
    // console.error("Error generating chat response:", error);
    // throw new Error(`Failed to generate AI response: ${error instanceof Error ? error.message : String(error)}`);
  // }
// }