import { checkAuth } from '../middlewares/auth'
import { Router } from 'express'
import Productos from '../models/productsModel'

const viewsRouter = Router()

viewsRouter.get('/login', checkAuth({ mustBeLoggedIn: false }), (req, res) => {
  res.render('/login')
})

viewsRouter.get(
  '/register',
  checkAuth({ mustBeLoggedIn: false }),
  (req, res) => {
    res.render('/register')
  }
)

viewsRouter.get('/profile', checkAuth({ mustBeLoggedIn: true }), (req, res) => {
  res.render('/profile', { user: req.session.user })
})

viewsRouter.get(
  '/products',
  checkAuth({ mustBeLoggedIn: true }),
  async (req, res) => {
    try {
      const products = await Productos.find({}).lean()
      res.render('/products', { user: req.session.user, products })
    } catch (error) {
      console.log(error)
      res.send('error')
    }
  }
)

export default viewsRouter
