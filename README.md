# TasteQuest - Indian Restaurant Website 🍛✨

A beautiful, responsive Indian restaurant website built with React and Tailwind CSS. Features authentic Indian cuisine, traditional flavors, and a modern dining experience with dark mode support, interactive menu categories, photo gallery, and reservation system.

## ✨ Features

### 🏠 Main Sections
- **Hero Section**: Full-width background with call-to-action buttons
- **Sticky Navigation**: Always visible with smooth scrolling
- **Menu Categories**: Interactive tabs for Appetizers, Main Course, Breads, Desserts, Beverages
- **Photo Gallery**: Masonry grid with lightbox modal
- **About Section**: Restaurant story and team profiles
- **Contact & Reservations**: Form with opening hours and map
- **Footer**: Complete information with social links

### 🎨 UI Enhancements
- **Dark Mode Toggle**: Cozy dining vibes for night browsing
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Smooth Animations**: Fade-in effects and hover transitions
- **Interactive Elements**: Hover effects, scale animations, and glowing borders
- **Floating Order Button**: Mobile-friendly call-to-action
- **Custom Scrollbar**: Themed scrollbar design

### 📱 Mobile Features
- **Hamburger Menu**: Collapsible navigation for mobile
- **Touch-Friendly**: Optimized for touch interactions
- **Responsive Images**: Optimized for all screen sizes
- **Floating Elements**: Easy access to key actions

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd TasteQuest
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## 🛠️ Tech Stack

- **React 18**: Modern React with hooks
- **Tailwind CSS**: Utility-first CSS framework
- **Vite**: Fast build tool and dev server
- **Lucide React**: Beautiful icons
- **PostCSS**: CSS processing
- **Autoprefixer**: CSS vendor prefixing

## 📁 Project Structure

```
TasteQuest/
├── public/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   ├── Hero.jsx
│   │   ├── Menu.jsx
│   │   ├── Gallery.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── DarkModeToggle.jsx
│   │   └── FloatingOrderButton.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

## 🎨 Customization

### Colors
The color scheme can be customized in `tailwind.config.js`:
- Primary colors: Orange theme for restaurant warmth
- Secondary colors: Gray scale for text and backgrounds
- Dark mode: Automatic color switching

### Content
- Update restaurant information in component files
- Replace images with your own restaurant photos
- Modify menu items in `Menu.jsx`
- Update contact details in `Contact.jsx` and `Footer.jsx`

### Styling
- Custom CSS classes in `src/index.css`
- Component-specific styles using Tailwind utilities
- Responsive breakpoints: `sm:`, `md:`, `lg:`, `xl:`

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🌙 Dark Mode

The website includes a complete dark mode implementation:
- Toggle button in top-right corner
- Persistent preference storage
- Smooth transitions between modes
- Optimized color schemes for both themes

## 🎯 Key Features Explained

### Menu System
- Category tabs with smooth transitions
- Food badges (vegetarian, gluten-free, etc.)
- Responsive grid layout
- Hover effects and animations

### Gallery
- Masonry grid layout
- Lightbox modal with navigation
- Image zoom on hover
- Category filtering (ready for implementation)

### Reservation Form
- Complete form with validation
- Date and time pickers
- Guest count selection
- Special requests field

### Performance
- Optimized images with lazy loading
- Efficient React components
- Minimal bundle size
- Fast loading times

## 🔧 Development

### Available Scripts
- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build

### Code Style
- ESLint configuration for code quality
- Prettier for consistent formatting
- Component-based architecture
- Reusable utility classes

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions or support, please contact:
- Email: info@tastequest.com
- Phone: (555) 123-4567

---

**TasteQuest** - Where culinary artistry meets unforgettable dining experiences ✨
