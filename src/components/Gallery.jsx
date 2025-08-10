import React, { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')

  const galleryImages = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Restaurant Interior',
      category: 'interior',
      size: 'large'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Indian Thali',
      category: 'food',
      size: 'medium'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Dessert Platter',
      category: 'dessert',
      size: 'medium'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Craft Cocktails',
      category: 'drinks',
      size: 'small'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Beach View',
      category: 'interior',
      size: 'large'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Wine Cellar',
      category: 'interior',
      size: 'small'
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Seafood Platter',
      category: 'food',
      size: 'medium'
    }
  ]

  // Filter images based on active category
  const filteredImages = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(image => image.category === activeCategory.toLowerCase())

  const openLightbox = (image) => {
    setSelectedImage(image)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setSelectedImage(null)
    document.body.style.overflow = 'unset'
  }

  const nextImage = () => {
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id)
    const nextIndex = (currentIndex + 1) % filteredImages.length
    setSelectedImage(filteredImages[nextIndex])
  }

  const prevImage = () => {
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id)
    const prevIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1
    setSelectedImage(filteredImages[prevIndex])
  }

  const handleCategoryClick = (category) => {
    setActiveCategory(category)
    // Close lightbox if open when changing categories
    if (selectedImage) {
      closeLightbox()
    }
  }

  const getGridClass = (size) => {
    // If Interior filter is active, make all images small
    if (activeCategory === 'Interior') {
      return 'col-span-1 row-span-1'
    }
    
    switch (size) {
      case 'large':
        return 'col-span-1 md:col-span-2 row-span-1 md:row-span-2'
      case 'medium':
        return 'col-span-1 md:col-span-1 row-span-1'
      case 'small':
        return 'col-span-1 row-span-1'
      default:
        return 'col-span-1 row-span-1'
    }
  }

  const categories = ['All', 'Food', 'Interior', 'Dessert', 'Drinks']

  return (
    <section id="gallery" className="section-padding bg-white dark:bg-secondary-900">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-secondary-900 dark:text-white">
            Photo Gallery
          </h2>
          <p className="text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
            Take a visual journey through our culinary world and elegant dining spaces
          </p>
        </div>

        {/* Gallery Categories */}
        <div className="mb-12 text-center">
          <h3 className="text-2xl font-serif font-semibold text-secondary-900 dark:text-white mb-8">
            Browse by Category
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className={`px-6 py-3 rounded-full font-medium shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-primary-500 text-white'
                    : 'bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 hover:bg-primary-500 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        {filteredImages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className={`${getGridClass(image.size)} group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500`}
                onClick={() => openLightbox(image)}
              >
                <div className="relative w-full h-full">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-start p-6">
                    <div className="text-white">
                      <h3 className="text-lg font-semibold mb-1">{image.alt}</h3>
                      <p className="text-sm capitalize opacity-90 bg-primary-500/80 px-2 py-1 rounded-full inline-block">
                        {image.category}
                      </p>
                    </div>
                  </div>
                  {/* Hover Icon */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📸</div>
            <h3 className="text-2xl font-serif font-semibold text-secondary-900 dark:text-white mb-2">
              No images found
            </h3>
            <p className="text-secondary-600 dark:text-secondary-300">
              No images available for the selected category.
            </p>
          </div>
        )}

        {/* Lightbox Modal */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-6xl max-h-full w-full">
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute -top-16 right-0 text-white hover:text-primary-400 transition-colors duration-300 z-10 bg-black/50 rounded-full p-2"
              >
                <X size={24} />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-primary-400 transition-colors duration-300 z-10 bg-black/50 rounded-full p-3"
              >
                <ChevronLeft size={32} />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-primary-400 transition-colors duration-300 z-10 bg-black/50 rounded-full p-3"
              >
                <ChevronRight size={32} />
              </button>

              {/* Image */}
              <div className="flex items-center justify-center h-full">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
                />
              </div>

              {/* Image Info */}
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white text-center bg-black/50 backdrop-blur-sm rounded-xl px-6 py-4">
                <h3 className="text-2xl font-semibold mb-2">{selectedImage.alt}</h3>
                <p className="text-sm capitalize opacity-90 bg-primary-500/80 px-3 py-1 rounded-full inline-block">
                  {selectedImage.category}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Gallery
