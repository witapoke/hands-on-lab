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

const Products = mongoose.model('products', productSchema)

export default Products
