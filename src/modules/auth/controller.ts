import type { FastifyRequest, FastifyReply } from 'fastify'
import { registerUser } from './service.js'
import { registerSchema } from './schema.js'

export async function registerController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const body = registerSchema.parse(request.body)

  const result = await registerUser(request.server, body)

  return reply.send(result)
}