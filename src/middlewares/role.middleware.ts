import type { FastifyReply, FastifyRequest } from 'fastify'

export function roleMiddleware(roles: string[]) {
  return async function (
    request: FastifyRequest,
    reply: FastifyReply
  ) {
    const user = await request.server.prisma.user.findUnique({
      where: {
        id: request.user.userId
      }
    })

    if (!user || !roles.includes(user.role)) {
      return reply.status(403).send({
        message: 'Forbidden'
      })
    }
  }
}