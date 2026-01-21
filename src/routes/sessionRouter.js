import { Router } from 'express'
import User from '../models/userModel'

const sessionRouter = Router()

sessionRouter.post('/register', async (req, res) => {
  const { nombre, apellido, edad, email, password } = req.body

  if (!nombre || !apellido || !edad || !email || !password)
    return res.status(400).send('Todos los campos son requeridos')

  const user = User.findOne({ email })

  if (user) return res.status(400).send('Ese email ya está registrado')

  await User.create({ nombre, apellido, edad, email, password })
})

sessionRouter.post('/login', async (req, res) => {})

sessionRouter.post('/logout', async (req, res) => {})
