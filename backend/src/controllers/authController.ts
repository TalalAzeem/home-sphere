import { type Request, type Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const mockUser = {
  id: 'user_1',
  name: 'Avery Taylor',
  email: 'avery@homesphere.ai',
  passwordHash: bcrypt.hashSync('SecurePass2026!', 10),
};

export async function register(req: Request, res: Response) {
  const parseResult = registerSchema.safeParse(req.body);
  if (!parseResult.success) {
    return res.status(400).json({ error: 'Invalid registration data' });
  }

  const { name, email, password } = parseResult.data;

  if (email === mockUser.email) {
    return res.status(409).json({ error: 'Email already in use' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const token = jwt.sign({ sub: 'user_2', name, email }, process.env.JWT_SECRET ?? 'secret', {
    expiresIn: '7d',
  });

  res.status(201).json({ user: { id: 'user_2', name, email }, token });
}

export async function login(req: Request, res: Response) {
  const parseResult = loginSchema.safeParse(req.body);
  if (!parseResult.success) {
    return res.status(400).json({ error: 'Invalid login data' });
  }

  const { email, password } = parseResult.data;

  if (email !== mockUser.email) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const validPassword = await bcrypt.compare(password, mockUser.passwordHash);
  if (!validPassword) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign({ sub: mockUser.id, name: mockUser.name, email: mockUser.email }, process.env.JWT_SECRET ?? 'secret', {
    expiresIn: '7d',
  });

  res.json({ user: { id: mockUser.id, name: mockUser.name, email: mockUser.email }, token });
}
