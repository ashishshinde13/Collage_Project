import React from 'react'

export default function SEO({ title, description }) {
  document.title = title || 'ShopSetup'
  return (
    <>
      <meta name="description" content={description || ''} />
    </>
  )
}
