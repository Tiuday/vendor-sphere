import { Router, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const conversations = await prisma.conversation.findMany({
      where: { userId: req.user!.id },
      include: {
        messages: { orderBy: { createdAt: 'desc' }, take: 1 },
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ data: conversations });
  } catch {
    res.status(500).json({ error: 'Failed to fetch conversations' });
  }
});

router.post('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { vendorId } = req.body;
    const existing = await prisma.conversation.findFirst({ where: { userId: req.user!.id, vendorId } });
    if (existing) return res.json({ data: existing });

    const conversation = await prisma.conversation.create({
      data: { userId: req.user!.id, vendorId },
    });
    res.status(201).json({ data: conversation });
  } catch {
    res.status(500).json({ error: 'Failed to create conversation' });
  }
});

router.get('/:id/messages', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const messages = await prisma.message.findMany({
      where: { conversationId: req.params.id },
      orderBy: { createdAt: 'asc' },
    });
    res.json({ data: messages });
  } catch {
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

router.post('/:id/messages', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const message = await prisma.message.create({
      data: { conversationId: req.params.id, senderId: req.user!.id, content: req.body.content },
    });
    res.status(201).json({ data: message });
  } catch {
    res.status(500).json({ error: 'Failed to send message' });
  }
});

export default router;
