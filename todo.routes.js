import express, { Router } from 'express';
import { createTodo, getTodos, updateTodo } from '../controllers/todo.controller.js';
import { authenticateToken } from '../middleware/auth.js';

const todoRoutes = Router();

todoRoutes.get('/', authenticateToken, getTodos);
todoRoutes.post('/', authenticateToken, createTodo);
todoRoutes.patch('/:id', authenticateToken, updateTodo);

export default todoRoutes;