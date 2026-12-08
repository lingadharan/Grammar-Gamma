import { randomUUID } from 'node:crypto';
import { Router, type Request, type Response } from 'express';
import { ChatController } from '../controller/chatController.js';

const route = Router();

const chat = new ChatController();

// Ephemeral fixtures for local development; no external services are called.
const mockChats: Array<{ _id: string; request: string; response: string; createdAt: string; updatedAt: string; __v: number }> = [];
route.use((req, res, next) => {
  if (process.env.MOCK_MODE !== 'true') return next();
  if (req.method === 'GET' && req.path === '/get-chat') {
    const id = req.query._id;
    if (id) {
      const record = mockChats.find((item) => item._id === id);
      return record ? res.json({ success: true, data: record }) : res.status(404).json({ success: false, message: 'Chat not found!' });
    }
    return res.json({ success: true, data: mockChats });
  }
  if (req.method === 'POST' && req.path === '/chat') {
    const prompt = req.body?.prompt;
    if (typeof prompt !== 'string' || !prompt.trim()) return res.status(400).json({ success: false, message: 'Prompt is required.' });
    const now = new Date().toISOString();
    const record = { _id: randomUUID(), request: prompt.trim(), response: 'This is a mock response for local testing. No AI request was made.', createdAt: now, updatedAt: now, __v: 0 };
    mockChats.push(record);
    return res.json({ success: true, data: record });
  }
  next();
});

route.post('/chat', (req: Request, res: Response) =>
  chat.geminiAIResponse(req, res)
);

route.get('/get-chat', (req: Request, res: Response) => chat.getChat(req, res));

export default route;
