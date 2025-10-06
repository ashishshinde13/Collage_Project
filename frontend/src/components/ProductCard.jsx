import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function ProductCard({ product }) {
  const [wish, setWish] = useState(false)
  return (
    <div className="border rounded p-4 hover:shadow-lg transition">
      <div className="h-40 bg-gray-100 flex items-center justify-center mb-4">
        <img src={product.images?.[0] || '/placeholder.png'} alt={product.title} className="max-h-full" />
      </div>
      <h4 className="font-semibold">{product.title}</h4>
      <p className="text-sm text-gray-600">{product.material}</p>
      <div className="flex items-center justify-between mt-2">
        <div className="font-bold">₹{product.price}</div>
        <div className="flex items-center gap-3">
          <button onClick={() => setWish(w => !w)} className={`text-sm ${wish ? 'text-red-500' : 'text-gray-400'}`}>{wish ? '♥' : '♡'}</button>
          <Link to={`/products/${product._id}`} className="text-blue-600 text-sm">View</Link>
        </div>
      </div>
    </div>
  )
}
