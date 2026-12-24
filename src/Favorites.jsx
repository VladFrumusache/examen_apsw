import React from 'react'
import { Link } from 'react-router-dom'
import ServiceCard from './ServiceCard'
import { services } from './services'

export default function Favorites({ favorites, onToggle }) {
  const saved = services.filter(item => favorites.includes(item.id))
  return <>
    <h1>Servicii favorite</h1>
    {saved.length === 0 ? <>
      <p>Nu ai servicii favorite.</p>
      <Link to="/">Vezi catalogul</Link>
    </> : <div className="grid">
      {saved.map(item => (
        <ServiceCard key={item.id} service={item} isFavorite onToggle={onToggle} />
      ))}
    </div>}
  </>
}
