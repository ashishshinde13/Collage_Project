import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

export default function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`/api/products/${id}`)
        setProduct(res.data)
      } catch (err) { console.error(err) }
    }
    fetchProduct()
  }, [id])

  if (!product) return <div>Loading...</div>

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-gray-100 p-4">{product.images?.[0] ? <img src={product.images[0]} alt={product.title} /> : <div className="h-64" />}</div>
      <div>
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p className="text-xl font-semibold mt-2">₹{product.price}</p>
        <p className="mt-4">{product.description}</p>
        <button className="mt-6 bg-blue-600 text-white px-4 py-2 rounded">Add to cart</button>
      </div>
    </div>
  )
}
