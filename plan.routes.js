import express, { Router } from 'express';
import { createPlan, getPlans, updatePlan, deletePlan } from '../controllers/paln.controller.js';
import { authenticateToken } from '../middleware/auth.js';

const planRoutes = Router();

planRoutes.get('/', authenticateToken, getPlans);
planRoutes.post('/', authenticateToken, createPlan);
planRoutes.put('/:id', authenticateToken, updatePlan);
planRoutes.delete('/:id', authenticateToken, deletePlan);

export default planRoutes;