import React from 'react'

export default function ProductCard({p}){
  return (
    <div className="border rounded-md overflow-hidden shadow-sm hover:shadow-md transition">
      <img src={p.pictures?.[0] || '/hero.jpg'} alt={p.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold text-gatec-navy">{p.name}</h3>
        <p className="text-sm text-gray-600 mt-2">{p.description}</p>
        <div className="mt-3 text-xs text-gray-500">{p.category}</div>
      </div>
    </div>
  )
}