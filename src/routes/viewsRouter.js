import { passportAuth, publicRoute } from '../middlewares/auth.js'
import { Router } from 'express'
import Productos from '../models/productsModel.js'
import passport from 'passport'

const viewsRouter = Router()

viewsRouter.get('/', publicRoute, (req, res) => {
  res.render('register')
})

viewsRouter.get('/login', publicRoute, (req, res) => {
  res.render('login')
})

viewsRouter.get('/profile', passportAuth('current'), (req, res) => {
  res.render('profile', { user: req.user })
})

viewsRouter.get('/products', passportAuth('current'), async (req, res) => {
  try {
    const products = await Productos.find({}).lean()
    res.render('products', { user: req.user, products })
  } catch (error) {
    console.log(error)
    res.send('error')
  }
})

export default viewsRouter
