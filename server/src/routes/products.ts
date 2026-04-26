import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate, requireRole, AuthRequest } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

router.get('/', async (req: Request, res: Response) => {
  try {
    const { search, category, vendorId, sort = 'newest', page = '1', limit = '20' } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const where: Record<string, unknown> = { isActive: true };
    if (search) where.name = { contains: search as string, mode: 'insensitive' };
    if (category && category !== 'All') where.category = category;
    if (vendorId) where.vendorId = vendorId;

    const orderBy: Record<string, string> = {};
    if (sort === 'price_asc') orderBy.price = 'asc';
    else if (sort === 'price_desc') orderBy.price = 'desc';
    else orderBy.createdAt = 'desc';

    const [products, total] = await Promise.all([
      prisma.product.findMany({ where, orderBy, skip, take: Number(limit), include: { vendor: { select: { name: true, rating: true, slug: true } } } }),
      prisma.product.count({ where }),
    ]);

    res.json({ data: products, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

router.get('/compare', async (req: Request, res: Response) => {
  try {
    const ids = (req.query.ids as string)?.split(',') || [];
    if (ids.length === 0) return res.json({ data: [] });
    const products = await prisma.product.findMany({
      where: { id: { in: ids } },
      include: { vendor: { select: { name: true, rating: true, responseTime: true } } },
    });
    res.json({ data: products });
  } catch {
    res.status(500).json({ error: 'Failed to fetch compare data' });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const product = await prisma.product.findUnique({
      where: { id: req.params.id },
      include: { vendor: true },
    });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json({ data: product });
  } catch {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

router.post('/', authenticate, requireRole('VENDOR', 'ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const vendor = await prisma.vendor.findUnique({ where: { userId: req.user!.id } });
    if (!vendor) return res.status(404).json({ error: 'No vendor profile found' });

    const product = await prisma.product.create({
      data: { ...req.body, vendorId: vendor.id, images: req.body.images || [] },
    });
    res.status(201).json({ data: product });
  } catch {
    res.status(500).json({ error: 'Failed to create product' });
  }
});

router.put('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const product = await prisma.product.findUnique({ where: { id: req.params.id }, include: { vendor: true } });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    if (product.vendor.userId !== req.user!.id && req.user!.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Forbidden' });
    }
    const updated = await prisma.product.update({ where: { id: req.params.id }, data: req.body });
    res.json({ data: updated });
  } catch {
    res.status(500).json({ error: 'Failed to update product' });
  }
});

router.delete('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const product = await prisma.product.findUnique({ where: { id: req.params.id }, include: { vendor: true } });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    if (product.vendor.userId !== req.user!.id && req.user!.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Forbidden' });
    }
    await prisma.product.update({ where: { id: req.params.id }, data: { isActive: false } });
    res.json({ message: 'Product deleted' });
  } catch {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

export default router;
