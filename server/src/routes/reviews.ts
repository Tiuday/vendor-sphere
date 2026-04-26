import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

router.get('/:vendorId', async (req: Request, res: Response) => {
  try {
    const reviews = await prisma.review.findMany({
      where: { vendorId: req.params.vendorId },
      include: { user: { select: { name: true, avatar: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ data: reviews });
  } catch {
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

router.post('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { vendorId, rating, comment } = req.body;
    const review = await prisma.review.create({
      data: { vendorId, userId: req.user!.id, rating, comment },
      include: { user: { select: { name: true } } },
    });

    // Update vendor avg rating
    const avg = await prisma.review.aggregate({ where: { vendorId }, _avg: { rating: true } });
    await prisma.vendor.update({ where: { id: vendorId }, data: { rating: avg._avg.rating || 0 } });

    res.status(201).json({ data: review });
  } catch {
    res.status(500).json({ error: 'Failed to create review' });
  }
});

export default router;
