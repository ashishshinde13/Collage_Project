import React from 'react'

export default function Contact() {
  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Contact</h1>
      <form className="space-y-4">
        <input className="w-full border p-2" placeholder="Name" />
        <input className="w-full border p-2" placeholder="Email" />
        <textarea className="w-full border p-2" placeholder="Message" />
        <div className="flex gap-2">
          <button className="bg-blue-600 text-white p-2 rounded">Send</button>
          <a href="https://wa.me/911234567890" target="_blank" rel="noreferrer" className="bg-green-500 text-white p-2 rounded">Order on WhatsApp</a>
        </div>
      </form>
    </div>
  )
}
