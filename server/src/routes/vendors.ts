import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate, requireRole, AuthRequest } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

router.get('/', async (req: Request, res: Response) => {
  try {
    const { category, sort = 'rating', page = '1', limit = '20', verified } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const where: Record<string, unknown> = {};
    if (category && category !== 'All') where.category = category;
    if (verified === 'true') where.isVerified = true;

    const orderBy: Record<string, string> = {};
    if (sort === 'rating') orderBy.rating = 'desc';
    else if (sort === 'orders') orderBy.totalOrders = 'desc';
    else if (sort === 'newest') orderBy.createdAt = 'desc';

    const [vendors, total] = await Promise.all([
      prisma.vendor.findMany({ where, orderBy, skip, take: Number(limit), include: { _count: { select: { products: true } } } }),
      prisma.vendor.count({ where }),
    ]);

    res.json({ data: vendors, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch {
    res.status(500).json({ error: 'Failed to fetch vendors' });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const vendor = await prisma.vendor.findFirst({
      where: { OR: [{ id: req.params.id }, { slug: req.params.id }] },
      include: { _count: { select: { products: true, reviews: true } } },
    });
    if (!vendor) return res.status(404).json({ error: 'Vendor not found' });
    res.json({ data: vendor });
  } catch {
    res.status(500).json({ error: 'Failed to fetch vendor' });
  }
});

router.post('/', authenticate, requireRole('VENDOR', 'ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const { name, category, description, gstNumber, phone, address, city, state } = req.body;
    const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

    const vendor = await prisma.vendor.create({
      data: { userId: req.user!.id, name, slug, category, description, gstNumber, phone, address, city, state },
    });
    res.status(201).json({ data: vendor });
  } catch {
    res.status(500).json({ error: 'Failed to create vendor' });
  }
});

router.put('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const vendor = await prisma.vendor.findUnique({ where: { id: req.params.id } });
    if (!vendor) return res.status(404).json({ error: 'Vendor not found' });
    if (vendor.userId !== req.user!.id && req.user!.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Forbidden' });
    }
    const updated = await prisma.vendor.update({ where: { id: req.params.id }, data: req.body });
    res.json({ data: updated });
  } catch {
    res.status(500).json({ error: 'Failed to update vendor' });
  }
});

router.get('/:id/products', async (req: Request, res: Response) => {
  try {
    const { page = '1', limit = '12' } = req.query;
    const skip = (Number(page) - 1) * Number(limit);
    const products = await prisma.product.findMany({
      where: { vendorId: req.params.id, isActive: true },
      skip, take: Number(limit),
    });
    res.json({ data: products });
  } catch {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

router.get('/:id/reviews', async (req: Request, res: Response) => {
  try {
    const reviews = await prisma.review.findMany({
      where: { vendorId: req.params.id },
      include: { user: { select: { name: true, avatar: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ data: reviews });
  } catch {
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

export default router;
