import type { FastifyInstance } from 'fastify'
import { registerController } from './controller.js'

export async function authRoutes(app: FastifyInstance) {
  app.post(
    '/register',
    {
      schema: {
        tags: ['Auth'],

        body: {
          type: 'object',
          required: ['email', 'password'],

          properties: {
            email: {
              type: 'string'
            },

            password: {
              type: 'string'
            }
          }
        }
      }
    },
    registerController
  )
}