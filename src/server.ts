import Fastify from 'fastify'

const app = Fastify({
  logger: true
})

app.get('/', async () => {
  return {
    message: 'Smart AI Sprint Planner API'
  }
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