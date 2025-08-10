import React, { useState } from 'react'

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('starters')

  const categories = [
    { id: 'starters', name: 'Appetizers', icon: '🥟' },
    { id: 'main-course', name: 'Main Course', icon: '🍛' },
    { id: 'breads', name: 'Breads', icon: '🫓' },
    { id: 'desserts', name: 'Desserts', icon: '🍰' },
    { id: 'drinks', name: 'Beverages', icon: '🥤' }
  ]

  const menuItems = {
    starters: [
      {
        name: 'Samosa Chaat',
        description: 'Crispy samosas topped with chutneys, yogurt, and sev',
        price: 12,
        badges: ['vegetarian', 'spicy'],
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        name: 'Chicken Tikka',
        description: 'Tender chicken marinated in spices and grilled to perfection',
        price: 18,
        badges: ['signature'],
        image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        name: 'Paneer Pakora',
        description: 'Crispy fritters made with fresh cottage cheese and herbs',
        price: 14,
        badges: ['vegetarian'],
        image: '/images/paneer-pakora.jpg'
      }
    ],
    'main-course': [
      {
        name: 'Butter Chicken',
        description: 'Tender chicken in rich tomato and butter gravy',
        price: 24,
        badges: ['signature'],
        image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        name: 'Mushroom Masala',
        description: 'Fresh mushrooms cooked in aromatic Indian spices and gravy',
        price: 22,
        badges: ['vegetarian', 'spicy'],
        image: '/images/mushroom-masala.jpg'
      },
      {
        name: 'Palak Paneer',
        description: 'Fresh spinach curry with homemade cottage cheese',
        price: 20,
        badges: ['vegetarian', 'gluten-free'],
        image: '/images/palak-paneer.jpg'
      }
    ],
    breads: [
      {
        name: 'Garlic Naan',
        description: 'Soft bread brushed with garlic butter and herbs',
        price: 4,
        badges: ['vegetarian'],
        image: '/images/naan.jpg'
      },
      {
        name: 'Butter Roti',
        description: 'Whole wheat flatbread with butter',
        price: 3,
        badges: ['vegetarian'],
        image: '/images/roti.jpg'
      },
      {
        name: 'Laccha Paratha',
        description: 'Layered whole wheat bread with ghee',
        price: 5,
        badges: ['vegetarian'],
        image: '/images/paratha.jpg'
      }
    ],
               desserts: [
             {
               name: 'Chocolate Cake',
               description: 'Rich chocolate cake with creamy frosting',
               price: 8,
               badges: ['vegetarian', 'signature'],
               image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
             },
             {
               name: 'Cheesecake',
               description: 'Creamy cheesecake with berry compote',
               price: 10,
               badges: ['vegetarian'],
               image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
             },
             {
               name: 'Ice Cream Sundae',
               description: 'Vanilla ice cream with chocolate sauce and nuts',
               price: 9,
               badges: ['vegetarian'],
               image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
             }
           ],
    drinks: [
      {
        name: 'Masala Chai',
        description: 'Spiced Indian tea with milk and aromatic spices',
        price: 5,
        badges: ['hot', 'signature'],
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
                   {
               name: 'Coffee',
               description: 'Freshly brewed coffee with rich aroma',
               price: 6,
               badges: ['hot'],
               image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
             },
             {
               name: 'Espresso',
               description: 'Strong Italian-style espresso shot',
               price: 7,
               badges: ['hot'],
               image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
             }
    ]
  }

  const getBadgeIcon = (badge) => {
    const icons = {
      vegetarian: '🌱',
      spicy: '🌶️',
      'gluten-free': '🌾',
      signature: '⭐',
      seafood: '🐟',
      wine: '🍷',
      hot: '☕'
    }
    return icons[badge] || '✨'
  }

  return (
    <section id="menu" className="section-padding bg-secondary-50 dark:bg-secondary-800">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-secondary-900 dark:text-white">
            Our Menu
          </h2>
          <p className="text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
            Discover our carefully curated selection of dishes, crafted with the finest ingredients and culinary expertise
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-primary-500 text-white shadow-lg'
                  : 'bg-white dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 hover:bg-primary-50 dark:hover:bg-secondary-600'
              }`}
            >
              <span className="text-xl">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems[activeCategory].map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-secondary-700 rounded-xl shadow-lg overflow-hidden card-hover"
            >
              {/* Item Image */}
              <div className="h-48 bg-secondary-200 dark:bg-secondary-600 relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                {/* Badges */}
                <div className="absolute top-3 right-3 flex gap-1">
                  {item.badges.map((badge, badgeIndex) => (
                    <span
                      key={badgeIndex}
                      className="bg-white/90 dark:bg-secondary-800/90 text-secondary-700 dark:text-secondary-300 px-2 py-1 rounded-full text-xs font-medium backdrop-blur-sm"
                    >
                      {getBadgeIcon(badge)} {badge}
                    </span>
                  ))}
                </div>
              </div>

              {/* Item Details */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-serif font-semibold text-secondary-900 dark:text-white">
                    {item.name}
                  </h3>
                  <span className="text-2xl font-bold text-primary-500">
                    ${item.price}
                  </span>
                </div>
                <p className="text-secondary-600 dark:text-secondary-300 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Special Highlight */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-8 text-white animate-glow">
            <h3 className="text-2xl font-serif font-bold mb-2">Today's Special</h3>
            <p className="text-lg mb-4">Chef's Thali Platter</p>
            <p className="text-primary-100 mb-6">Experience the complete Indian dining experience with our chef's special thali featuring 6 different dishes, rice, bread, and dessert</p>
            <button 
              className="btn-secondary border-white text-white hover:bg-white hover:text-primary-600"
              onClick={() => {
                const contactSection = document.querySelector('#contact')
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' })
                }
              }}
            >
              Reserve Your Table
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Menu
