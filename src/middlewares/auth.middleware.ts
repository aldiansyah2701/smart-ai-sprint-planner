import jwt from 'jsonwebtoken'
import type { FastifyReply, FastifyRequest } from 'fastify'

export async function authMiddleware(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const authHeader = request.headers.authorization

    if (!authHeader) {
      return reply.status(401).send({
        message: 'Unauthorized'
      })
    }

    const token = authHeader.replace('Bearer ', '')

    const payload = jwt.verify(
      token,
      process.env.JWT_ACCESS_SECRET!
    ) as {
      userId: string
    }

    request.user = payload

  } catch (err) {
    return reply.status(401).send({
      message: 'Invalid token'
    })
  }
}