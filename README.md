# 🛍️ Branded T-Shirts E-Commerce Store

A modern, premium e-commerce web application for branded t-shirts built with React, Vite, Tailwind CSS, and Supabase.

![Project Banner](https://via.placeholder.com/1200x400?text=Branded+Tees+Store)

## ✨ Features

- 🎨 **Glassmorphism UI Design** - Modern, premium Apple/Nike-inspired interface
- 🛍️ **Complete Shopping Experience** - Browse, filter, cart, and wishlist
- 👨‍💼 **Admin Dashboard** - Full CRUD operations for products and brands
- 🔐 **Authentication** - Secure user login and registration with Supabase
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile
- 🌙 **Dark/Light Mode** - Toggle between themes
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development
- 🎭 **Smooth Animations** - Framer Motion for beautiful transitions

## 🚀 Tech Stack

**Frontend:**
- React 18
- Vite
- Tailwind CSS v3.3
- Framer Motion
- Lucide Icons
- Zustand (State Management)
- React Router v6

**Backend:**
- Supabase (PostgreSQL, Authentication, Storage)

## 📦 Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/branded-tees-store.git
cd branded-tees-store
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root directory:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. **Set up Supabase Database**

- Create a Supabase project at [supabase.com](https://supabase.com)
- Run the SQL schema from `database/schema.sql` in your Supabase SQL Editor
- Create a storage bucket named `product-images` with public access

5. **Run the development server**
```bash
npm run dev
```

Visit `http://localhost:5173` to view the app.

## 🏗️ Build for Production
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 📁 Project Structure
```
branded-tees-store/
├── src/
│   ├── components/       # Reusable components
│   │   ├── common/      # Common UI components
│   │   ├── layout/      # Layout components
│   │   ├── home/        # Home page components
│   │   ├── shop/        # Shop page components
│   │   └── admin/       # Admin components
│   ├── pages/           # Page components
│   │   ├── admin/       # Admin pages
│   │   └── ...
│   ├── store/           # Zustand store
│   ├── lib/             # Supabase client
│   ├── utils/           # Helper functions
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── .env.example         # Environment variables template
├── .gitignore          # Git ignore rules
└── README.md           # Project documentation
```

## 🎯 Features Overview

### 🏠 **Public Pages**
- Home - Hero section, featured brands, category showcase
- Shop - All products with advanced filtering
- Men's Collection
- Ladies' Collection
- Children's Collection
- Gallery - Product showcase with 3D effects
- About Us
- Contact Us

### 👤 **User Features**
- User Registration & Login
- Profile Management
- Shopping Cart
- Wishlist
- Order History

### 👨‍💼 **Admin Features**
- Dashboard with Analytics
- Product Management (Add/Edit/Delete)
- Brand Management
- Order Management
- Customer Management

## 🎨 Color Palette
```
Primary: Indigo (#6366f1) to Purple (#a855f7)
Secondary: Pink (#ec4899) to Rose (#f43f5e)
Success: Green (#10b981) to Emerald (#059669)
Warning: Yellow (#f59e0b) to Orange (#f97316)
Danger: Red (#ef4444) to Orange (#f97316)
```

## 🔑 Key Components

- **GlassCard** - Glassmorphism card component
- **GlassButton** - Animated button with glass effect
- **GlassInput** - Form input with glass styling
- **ProductCard** - Product display card with animations
- **FilterSidebar** - Advanced product filtering
- **Navbar** - Responsive navigation with mobile menu
- **Footer** - Site-wide footer with links

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

### Deploy to Netlify

1. Push your code to GitHub
2. Connect repository in Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Add environment variables
6. Deploy!

## 📝 Environment Variables

Required environment variables:
```env
VITE_SUPABASE_URL=        # Your Supabase project URL
VITE_SUPABASE_ANON_KEY=   # Your Supabase anonymous key
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from Apple Store and Nike
- Icons from Lucide React
- UI animations with Framer Motion
- Backend powered by Supabase


Made with ❤️ by Asry Ahamed