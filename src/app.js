import express from 'express'
import mongoose from 'mongoose'
import session from 'express-session'
import MongoStore from 'connect-mongo'
import handlebars from 'express-handlebars'
import userRouter from './routes/userRouter.js'

const PORT = 8080
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

mongoose.connect(
  'mongodb+srv://ignaciomanganaro22_db_user:Reformednacho90@entregafinalmanganaro.hbtzdha.mongodb.net/hands-on-lab'
)

app.use(
  session({
    store: MongoStore.create({
      mongoUrl:
        'mongodb+srv://ignaciomanganaro22_db_user:Reformednacho90@entregafinalmanganaro.hbtzdha.mongodb.net/session-mongo',
      collectionName: 'sessions',
      ttl: 3600
    }),
    secret: 'nachosecret',
    resave: true,
    saveUninitialized: true
  })
)

app.engine('handlebars', handlebars.engine())
app.set('view engine', 'handlebars')
app.set('views', './views')

app.listen(PORT, () => {
  console.log(`Start Server in Port ${PORT}`)
})
