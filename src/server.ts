import Fastify from 'fastify'
import prismaPlugin from './plugins/prisma.js'
import { authRoutes } from './modules/auth/route.js'
import { authMiddleware } from './middlewares/auth.middleware.js'
import { roleMiddleware } from './middlewares/role.middleware.js'

const app = Fastify({
  logger: true
})

await app.register(prismaPlugin)

await app.register(authRoutes, { prefix: '/auth' })

app.get('/', async () => {
  return {
    message: 'Smart AI Sprint Planner API'
  }
})

app.get('/users', async (request, reply) => {
  const users = await app.prisma.user.findMany()

  return users
})

app.get(
  '/me',
  {
    preHandler: [authMiddleware]
  },
  async (request, reply) => {
    const user = await app.prisma.user.findUnique({
      where: {
        id: request.user.userId
      }
    })

    return user
  }
)

app.get(
  '/admin',
  {
    preHandler: [
      authMiddleware,
      roleMiddleware(['ADMIN'])
    ]
  },
  async () => {
    return {
      message: 'Welcome admin'
    }
  }
)

const start = async () => {
  try {
    await app.listen({
      port: 3002,
      host: '0.0.0.0'
    })

    console.log('Server running')
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

start()