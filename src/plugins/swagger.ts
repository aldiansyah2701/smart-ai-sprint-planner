import fp from 'fastify-plugin'
import swagger from '@fastify/swagger'
import swaggerUi from '@fastify/swagger-ui'
import type { FastifyInstance } from 'fastify'

async function swaggerPlugin(app: FastifyInstance) {
    await app.register(swagger, {
        openapi: {
            info: {
                title: 'Smart AI Sprint Planner API',
                description: 'Backend API documentation',
                version: '1.0.0'
            },

            servers: [
                {
                    url: 'http://localhost:3002'
                }
            ],

            components: {
                securitySchemes: {
                    bearerAuth: {
                        type: 'http',
                        scheme: 'bearer',
                        bearerFormat: 'JWT'
                    }
                }
            }
        }
    })

    await app.register(swaggerUi, {
        routePrefix: '/docs'
    })
}

export default fp(swaggerPlugin)