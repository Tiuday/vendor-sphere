import { Router, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate, requireRole, AuthRequest } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const where = req.user!.role === 'VENDOR'
      ? { vendor: { userId: req.user!.id } }
      : { customerId: req.user!.id };
    const orders = await prisma.order.findMany({
      where,
      include: { items: { include: { product: { select: { name: true, images: true } } } }, vendor: { select: { name: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ data: orders });
  } catch {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

router.post('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { vendorId, items, address } = req.body;
    const total = items.reduce((sum: number, item: { price: number; qty: number }) => sum + item.price * item.qty, 0);

    const order = await prisma.order.create({
      data: {
        customerId: req.user!.id,
        vendorId,
        total,
        address,
        items: { create: items },
      },
      include: { items: true },
    });

    await prisma.vendor.update({ where: { id: vendorId }, data: { totalOrders: { increment: 1 } } });
    res.status(201).json({ data: order });
  } catch {
    res.status(500).json({ error: 'Failed to create order' });
  }
});

router.put('/:id/status', authenticate, requireRole('VENDOR', 'ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const order = await prisma.order.update({
      where: { id: req.params.id },
      data: { status: req.body.status },
    });
    res.json({ data: order });
  } catch {
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

export default router;
