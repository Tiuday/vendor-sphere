import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

router.get('/', async (_req: Request, res: Response) => {
  try {
    const ads = await prisma.ad.findMany({ where: { isActive: true } });
    res.json({ data: ads });
  } catch {
    res.status(500).json({ error: 'Failed to fetch ads' });
  }
});

export default router;
