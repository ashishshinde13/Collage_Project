import React from 'react'

export default function WhatsAppButton() {
  const phone = '8421452047' // update to company number
  const text = encodeURIComponent('Hello, I want to order from ShopSetup')
  return (
    <a href={`https://wa.me/${phone}?text=${text}`} target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 bg-green-500 p-4 rounded-full shadow-lg text-white">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
        <path d="M13.601 2.326A7.95 7.95 0 0 0 8 0C3.58 0 .021 3.58.021 8.001c0 1.414.369 2.78 1.07 3.98L0 16l3.99-1.05A7.966 7.966 0 0 0 8 16c4.42 0 7.999-3.58 7.999-7.999 0-1.99-.73-3.82-2.398-5.675z"/>
      </svg>
    </a>
  )
}
