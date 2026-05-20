import Fastify from 'fastify'
import prismaPlugin from './plugins/prisma.js'
import { authRoutes } from './modules/auth/route.js'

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