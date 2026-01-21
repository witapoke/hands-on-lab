import mongoose from 'mongoose'

const productSchema = mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  precio: {
    type: Number,
    required: true
  }
})

const Productos = mongoose.model('products', productSchema)

export default Productos
