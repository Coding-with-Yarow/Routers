import express, { Router } from 'express';
import { register, login, getCurrentUser } from '../controllers/user.controller.js';
import { authenticateToken } from '../middleware/auth.js';

const userRoutes = Router();

userRoutes.post('/register', register);
userRoutes.post('/login', login);
userRoutes.get('/me', authenticateToken, getCurrentUser);

export default userRoutes;