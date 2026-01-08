import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

function getBotResponse(userMessage: string): string {
  const lowerMsg = userMessage.toLowerCase();
  
  if (lowerMsg.includes("time") || lowerMsg.includes("timing") || lowerMsg.includes("hour") || lowerMsg.includes("open")) {
    return "The institute is open from 9:00 AM to 5:00 PM, Monday through Saturday.";
  }
  if (lowerMsg.includes("fee") || lowerMsg.includes("cost") || lowerMsg.includes("price") || lowerMsg.includes("payment")) {
    return "The course fee is $500 per semester. We accept cash, card, and bank transfers.";
  }
  if (lowerMsg.includes("contact") || lowerMsg.includes("phone") || lowerMsg.includes("email") || lowerMsg.includes("call")) {
    return "You can reach us at contact@institute.com or call us at +1 (555) 123-4567.";
  }
  if (lowerMsg.includes("address") || lowerMsg.includes("location") || lowerMsg.includes("where")) {
    return "We are located at 123 Education Lane, Knowledge City, State, 12345.";
  }
  if (lowerMsg.includes("course") || lowerMsg.includes("subject") || lowerMsg.includes("program")) {
    return "We offer courses in Computer Science, Mathematics, Physics, and English Literature.";
  }
  if (lowerMsg.includes("admission") || lowerMsg.includes("join") || lowerMsg.includes("apply") || lowerMsg.includes("register")) {
    return "Admission forms are available on our website under the 'Admissions' tab. Applications are open for the Fall semester.";
  }
  if (lowerMsg.includes("library") || lowerMsg.includes("book")) {
    return "Our library is well-stocked and open 24/7 for students with a valid ID card.";
  }
  if (lowerMsg.includes("exam") || lowerMsg.includes("test")) {
    return "Exams are held at the end of every semester. The next exam schedule will be posted on the notice board.";
  }
  if (lowerMsg.includes("holiday") || lowerMsg.includes("vacation") || lowerMsg.includes("closed")) {
    return "We are closed on all public holidays and Sundays. Summer vacation is from June to July.";
  }
  if (lowerMsg.includes("result") || lowerMsg.includes("score") || lowerMsg.includes("grade")) {
    return "Results are typically declared 2 weeks after the final exams.";
  }
  if (lowerMsg.includes("faculty") || lowerMsg.includes("teacher") || lowerMsg.includes("professor")) {
    return "Our faculty comprises experienced professors and industry experts from top universities.";
  }
  if (lowerMsg.includes("placement") || lowerMsg.includes("job") || lowerMsg.includes("career")) {
    return "We have a dedicated placement cell and a 95% placement record for our graduating students.";
  }
  if (lowerMsg.includes("hostel") || lowerMsg.includes("accommodation") || lowerMsg.includes("dorm")) {
    return "Hostel facilities are available for both boys and girls within the campus.";
  }
  if (lowerMsg.includes("transport") || lowerMsg.includes("bus")) {
    return "Bus service is available from major city points for students and staff.";
  }
  if (lowerMsg.includes("scholarship") || lowerMsg.includes("financial aid")) {
    return "Merit-based scholarships are available for top performers. Please contact the admin office for details.";
  }
  
  return "I'm sorry, I didn't quite understand that. I can answer questions about timings, fees, courses, admissions, and more.";
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.chat.history.path, async (req, res) => {
    const messages = await storage.getMessages();
    res.json(messages);
  });

  app.post(api.chat.send.path, async (req, res) => {
    try {
      const input = api.chat.send.input.parse(req.body);
      
      // Save user message
      await storage.createMessage({
        role: "user",
        content: input.message
      });

      // Generate and save bot response
      const botContent = getBotResponse(input.message);
      const botMessage = await storage.createMessage({
        role: "bot",
        content: botContent
      });

      res.json(botMessage);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.post(api.chat.clear.path, async (req, res) => {
    await storage.clearMessages();
    res.status(204).send();
  });

  return httpServer;
}
