import React from 'react'

const About = () => {
  const teamMembers = [
    {
      name: 'Chef Rajesh Kumar',
      role: 'Head Chef',
      image: '/images/chef-1.jpg',
      bio: 'With over 20 years of experience in traditional Indian cuisine, Chef Rajesh brings authentic flavors from across India.',
      specialties: ['North Indian', 'Tandoori', 'Curry Mastery']
    },
    {
      name: 'Priya Sharma',
      role: 'Dessert Specialist',
      image: '/images/chef-2.jpg',
      bio: 'Priya specializes in traditional Indian sweets and modern fusion desserts that celebrate our rich culinary heritage.',
      specialties: ['Indian Sweets', 'Fusion Desserts', 'Traditional Recipes']
    },
    {
      name: 'Amit Patel',
      role: 'Beverage Manager',
      image: '/images/chef-3.jpg',
      bio: 'Amit curates our selection of traditional Indian beverages and creates perfect drink pairings for every meal.',
      specialties: ['Masala Chai', 'Lassi Varieties', 'Spice Blends']
    }
  ]

  const stats = [
    { number: '15+', label: 'Years of Excellence' },
    { number: '50+', label: 'Awards & Recognition' },
    { number: '1000+', label: 'Happy Customers' },
    { number: '4.9', label: 'Average Rating' }
  ]

  return (
    <section id="about" className="section-padding bg-secondary-50 dark:bg-secondary-800">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-secondary-900 dark:text-white">
            Our Story
          </h2>
          <p className="text-lg text-secondary-600 dark:text-secondary-300 max-w-3xl mx-auto">
            Discover the passion, tradition, and authentic flavors that make TasteQuest a true Indian culinary destination
          </p>
        </div>

        {/* Main Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-serif font-semibold text-secondary-900 dark:text-white">
              A Journey Through Indian Flavors
            </h3>
            <p className="text-secondary-600 dark:text-secondary-300 leading-relaxed">
              Founded in 2005, TasteQuest began as a dream to bring authentic Indian cuisine to food lovers. Our founder, 
              Chef Rajesh Kumar, envisioned a place where traditional recipes meet modern dining, creating an experience 
              that transports you straight to the heart of India.
            </p>
            <p className="text-secondary-600 dark:text-secondary-300 leading-relaxed">
              Today, we continue to celebrate the rich diversity of Indian cuisine while maintaining the warmth and 
              hospitality that has made us a beloved destination. Our commitment to authentic flavors extends from 
              our carefully sourced spices to every aspect of your dining experience.
            </p>
                          <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🌟</span>
                  <span className="text-secondary-700 dark:text-secondary-300">Authentic Recipes</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🌶️</span>
                  <span className="text-secondary-700 dark:text-secondary-300">Fresh Spices</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🍛</span>
                  <span className="text-secondary-700 dark:text-secondary-300">Traditional Cooking</span>
                </div>
              </div>
          </div>
          
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Indian Restaurant Interior"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-secondary-700 rounded-xl p-6 shadow-lg">
              <p className="text-2xl font-serif font-bold text-primary-500">18+</p>
              <p className="text-secondary-600 dark:text-secondary-300">Years of Excellence</p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary-500 mb-2">
                {stat.number}
              </div>
              <div className="text-secondary-600 dark:text-secondary-300 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Team Section */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-serif font-semibold text-secondary-900 dark:text-white mb-4">
            Meet Our Team
          </h3>
          <p className="text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
            Our passionate team of culinary professionals brings creativity, expertise, and dedication to every dish
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white dark:bg-secondary-700 rounded-xl shadow-lg overflow-hidden card-hover"
            >
              <div className="h-64 relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h4 className="text-xl font-serif font-semibold text-secondary-900 dark:text-white mb-1">
                  {member.name}
                </h4>
                <p className="text-primary-500 font-medium mb-3">{member.role}</p>
                <p className="text-secondary-600 dark:text-secondary-300 text-sm leading-relaxed mb-4">
                  {member.bio}
                </p>
                <div className="flex flex-wrap gap-2">
                  {member.specialties.map((specialty, specialtyIndex) => (
                    <span
                      key={specialtyIndex}
                      className="px-3 py-1 bg-secondary-100 dark:bg-secondary-600 text-secondary-700 dark:text-secondary-300 text-xs rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Philosophy Section */}
        <div className="mt-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-serif font-bold mb-4">Our Philosophy</h3>
          <p className="text-lg text-primary-100 max-w-3xl mx-auto leading-relaxed">
            "We believe that authentic Indian dining is not just about the food—it's about creating a journey through 
            the diverse flavors and traditions of India. Every spice, every technique, and every dish tells a story 
            of our rich culinary heritage, ensuring your experience is truly memorable."
          </p>
          <p className="text-primary-200 mt-4 font-medium">— Chef Rajesh Kumar</p>
        </div>
      </div>
    </section>
  )
}

export default About
