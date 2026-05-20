import type { FastifyInstance } from 'fastify'
import { registerController } from './controller.js'

export async function authRoutes(app: FastifyInstance) {
  app.post('/register', registerController)
}