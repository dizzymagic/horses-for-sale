import { useState } from 'react'
import './App.css'

const horses = [
  {
    id: 1,
    name: 'Midnight Star',
    breed: 'Andalusian',
    age: 6,
    gender: 'Mare',
    height: '16.1hh',
    color: 'Black',
    price: 45000,
    description: 'Elegant Andalusian mare with exceptional movement and temperament. Trained in dressage with potential for higher levels.',
    image: 'https://images.pexels.com/photos/1585322/pexels-photo-1585322.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'dressage',
    featured: true
  },
  {
    id: 2,
    name: 'Thunderbolt',
    breed: 'Dutch Warmblood',
    age: 8,
    gender: 'Gelding',
    height: '17.0hh',
    color: 'Bay',
    price: 75000,
    description: 'Experienced show jumper with multiple Grand Prix wins. Perfect for competitive rider looking to move up the ranks.',
    image: 'https://images.pexels.com/photos/1105081/pexels-photo-1105081.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'jumping',
    featured: true
  },
  {
    id: 3,
    name: 'Gentle Breeze',
    breed: 'Quarter Horse',
    age: 5,
    gender: 'Mare',
    height: '15.2hh',
    color: 'Chestnut',
    price: 18000,
    description: 'Well-started Quarter Horse mare, excellent for trail riding and ranch work. Quiet demeanor, perfect for intermediate riders.',
    image: 'https://images.pexels.com/photos/1586078/pexels-photo-1586078.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'trail'
  },
  {
    id: 4,
    name: 'Apollo',
    breed: 'Friesian',
    age: 7,
    gender: 'Stallion',
    height: '16.3hh',
    color: 'Black',
    price: 55000,
    description: 'Majestic Friesian stallion with flowing mane and feathers. Under saddle training complete, suitable for exhibition or breeding.',
    image: 'https://images.pexels.com/photos/134476/pexels-photo-134476.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'dressage',
    featured: true
  },
  {
    id: 5,
    name: 'Ruby Rose',
    breed: 'Arabian',
    age: 4,
    gender: 'Mare',
    height: '15.0hh',
    color: 'Chestnut',
    price: 22000,
    description: 'Beautiful Arabian mare with classic dish face and floating movement. Started under saddle, ready for endurance or pleasure.',
    image: 'https://images.pexels.com/photos/267391/pexels-photo-267391.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'trail'
  },
  {
    id: 6,
    name: 'Storm Chaser',
    breed: 'Thoroughbred',
    age: 5,
    gender: 'Gelding',
    height: '16.2hh',
    color: 'Grey',
    price: 28000,
    description: 'Off-track Thoroughbred successfully retrained for eventing. Brave and athletic with lots of potential.',
    image: 'https://images.pexels.com/photos/199273/pexels-photo-199273.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'jumping'
  },
  {
    id: 7,
    name: 'Willow',
    breed: 'Haflinger',
    age: 9,
    gender: 'Mare',
    height: '14.2hh',
    color: 'Palomino',
    price: 12000,
    description: 'Gentle Haflinger mare suitable for family riding. Great with children, safe and reliable on trails.',
    image: 'https://images.pexels.com/photos/66871/pexels-photo-66871.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'trail'
  },
  {
    id: 8,
    name: 'Valor',
    breed: 'Hanoverian',
    age: 10,
    gender: 'Gelding',
    height: '17.1hh',
    color: 'Dark Bay',
    price: 65000,
    description: 'Schoolmaster-level dressage horse with Prix St. Georges experience. Excellent for amateur moving up the levels.',
    image: 'https://images.pexels.com/photos/825147/pexels-photo-825147.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'dressage'
  }
]

const categories = [
  { id: 'all', label: 'All Horses' },
  { id: 'dressage', label: 'Dressage' },
  { id: 'jumping', label: 'Show Jumping' },
  { id: 'trail', label: 'Trail & Pleasure' }
]

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(price)
}

function HorseCard({ horse }) {
  return (
    <div className="horse-card">
      <div className="image-container">
        <img src={horse.image} alt={horse.name} className="horse-image" />
        {horse.featured && <span className="badge featured">Featured</span>}
        {!horse.featured && <span className="badge">{horse.category}</span>}
        <span className="price-badge">{formatPrice(horse.price)}</span>
      </div>
      <div className="card-content">
        <h3 className="horse-name">{horse.name}</h3>
        <p className="horse-breed">{horse.breed}</p>
        <div className="horse-details">
          <div className="detail-item">
            <span className="detail-label">Age</span>
            <span className="detail-value">{horse.age} yrs</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Height</span>
            <span className="detail-value">{horse.height}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Gender</span>
            <span className="detail-value">{horse.gender}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Color</span>
            <span className="detail-value">{horse.color}</span>
          </div>
        </div>
        <p className="horse-description">{horse.description}</p>
      </div>
      <div className="card-actions">
        <button className="btn btn-secondary">View Details</button>
        <button className="btn btn-primary">Contact Seller</button>
      </div>
    </div>
  )
}

function App() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredHorses = activeCategory === 'all'
    ? horses
    : horses.filter(horse => horse.category === activeCategory)

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>Premium Horses for Sale</h1>
          <p>Find your perfect equine partner from our curated selection</p>
        </div>
      </header>

      <div className="container">
        <div className="filter-bar">
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-chip ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <main>
          <h2 className="section-title">
            {activeCategory === 'all' ? 'All Horses' : categories.find(c => c.id === activeCategory)?.label}
          </h2>
          <p className="section-subtitle">{filteredHorses.length} horses available</p>

          {filteredHorses.length > 0 ? (
            <div className="horse-grid">
              {filteredHorses.map(horse => (
                <HorseCard key={horse.id} horse={horse} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No horses found</h3>
              <p>Try selecting a different category</p>
            </div>
          )}
        </main>
      </div>

      <footer className="footer">
        <div className="container">
          <p>Premium Horse Sales &copy; 2026 | <a href="#">Privacy Policy</a> | <a href="#">Terms of Service</a></p>
        </div>
      </footer>
    </div>
  )
}

export default App
