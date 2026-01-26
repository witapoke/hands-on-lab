import passport from 'passport'
import passportLocal from 'passport-local'
import User from '../models/userModel.js'
import Cart from '../models/cartModel.js'
import { PRIVATE_KEY } from './generateToken.js'
import { createHash } from './hashPassword.js'
import { isValidPassword } from './hashPassword.js'
import { ExtractJwt, Strategy as JWTStrategy } from 'passport-jwt'

const LocalStrategy = passportLocal.Strategy

const cookieExtractor = (req) => {
  let token = null
  if (req && req.signedCookies) {
    token = req.signedCookies['currentUser']
  }
  return token
}

//REGISTER

const initializePassport = () => {
  passport.use(
    'register',
    new LocalStrategy(
      { passReqToCallback: true, usernameField: 'email' },
      async (req, username, password, done) => {
        const { first_name, last_name, email, age } = req.body

        const newCart = await Cart.create({ products: [] })

        try {
          let user = await User.findOne({ email })

          if (user) {
            done(null, false, { message: 'El usuario ya existe' })
          } else {
            const newUser = {
              first_name,
              last_name,
              email,
              age,
              cart: newCart._id,
              password: createHash(password)
            }

            let result = await User.create(newUser)

            const userPayload = {
              id: result._id,
              first_name: result.first_name,
              last_name: result.last_name,
              email: result.email,
              role: result.role,
              age: result.age,
              cart: result.cart
            }

            return done(null, userPayload)
          }
        } catch (error) {
          return done(error)
        }
      }
    )
  )

  passport.use(
    'login',
    new LocalStrategy(
      { passReqToCallback: true, usernameField: 'email' },
      async (req, email, password, done) => {
        try {
          if (!email || !password)
            return done(null, false, {
              message: 'Todos los campos son requeridos'
            })

          const user = await User.findOne({ email }).populate('cart').lean()

          if (!user) {
            return done(null, false, { message: 'Usuario no encontrado' })
          }

          if (!isValidPassword(user, password)) {
            return done(null, false, { message: 'Credenciales incorrectas' })
          }

          const userPayload = {
            first_name: user.first_name,
            last_name: user.last_name,
            email,
            id: user._id,
            age: user.age,
            role: user.role,
            cart: user.cart
          }

          return done(null, userPayload)
        } catch (error) {
          return done(error)
        }
      }
    )
  )

  passport.use(
    'current',
    new JWTStrategy(
      {
        jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
        secretOrKey: PRIVATE_KEY
      },
      async (payload, done) => {
        try {
          return done(null, payload)
        } catch (error) {
          return done(error)
        }
      }
    )
  )
}

export default initializePassport
