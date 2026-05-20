import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import type { FastifyInstance } from 'fastify'
import type { RegisterInput } from './schema.js'

export async function registerUser(
  app: FastifyInstance,
  payload: RegisterInput
) {
  const existingUser = await app.prisma.user.findUnique({
    where: {
      email: payload.email
    }
  })

  if (existingUser) {
    throw new Error('Email already registered')
  }

  const hashedPassword = await bcrypt.hash(payload.password, 10)

  const user = await app.prisma.user.create({
    data: {
      email: payload.email,
      password: hashedPassword
    }
  })

  const token = jwt.sign(
    {
      userId: user.id
    },
    process.env.JWT_ACCESS_SECRET!,
    {
      expiresIn: '1d'
    }
  )

  return {
    user,
    token
  }
}