# Handmark E-Commerce Platform

A modern, responsive e-commerce storefront built using **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Swiper.js**. This project was developed as part of a frontend development assignment with a focus on reusable architecture, responsive design, performance, and scalable component-driven development.

---

## Project Overview

This application recreates a premium handicraft and artisan marketplace experience inspired by the Handmark platform.

The primary goal was to build a clean, maintainable, and production-ready frontend while following modern React and Next.js best practices.

---

## Key Features

### Responsive User Experience

* Fully responsive design across Mobile, Tablet, and Desktop devices
* Adaptive navigation and layouts
* Optimized image rendering using Next.js Image component

### Home Page Sections

* Hero Banner Slider
* Category Navigation
* Mega Menu Navigation
* State Collection Showcase
* Featured Collections
* Apparel Exclusive
* Handmark Exclusive
* Jewellery Exclusive
* Trending Products
* New Arrivals
* Best Deals
* Shop By Occasion
* Trust & Benefits Section
* Multi-column Footer

### Navigation System

* Responsive Header
* Search Bar with Category Selection
* Wishlist & Cart Actions
* Mobile Drawer Navigation
* Desktop Mega Menu

### Reusable Architecture

* Reusable Card Components
* Shared Section Components
* Centralized Data Management
* Scalable Folder Structure

---

## Tech Stack

### Frontend

* Next.js 15 (App Router)
* React 19
* TypeScript

### Styling

* Tailwind CSS
* Responsive Design Principles

### UI Libraries

* Lucide React
* React Icons
* Swiper.js

### Optimization

* Next.js Image Optimization
* Component Reusability
* Responsive Rendering

---

## Project Structure

```bash
src/
│
├── app/
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── common/
│   │   ├── CategoryCard.tsx
│   │   ├── ProductCard.tsx
│   │   ├── SectionTitle.tsx
│   │   └── StateCard.tsx
│   │
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── CategoriesSection.tsx
│   │   ├── StateCollection.tsx
│   │   ├── FeaturedCollections.tsx
│   │   ├── ApparelExclusive.tsx
│   │   ├── ArtisanExclusive.tsx
│   │   ├── JewelleryExclusive.tsx
│   │   ├── TrendingProducts.tsx
│   │   ├── NewArrivals.tsx
│   │   ├── BestDeals.tsx
│   │   ├── OccasionSection.tsx
│   │   └── TrustSection.tsx
│   │
│   └── layout/
│       ├── Header.tsx
│       ├── Navbar.tsx
│       └── Footer.tsx
│
├── data/
│
├── public/
│
└── types/
```

---

## Development Setup

Clone the repository and install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Application will be available at:

```bash
http://localhost:3000
```

---

## Design & Development Considerations

* Component-driven architecture for scalability
* Separation of concerns through dedicated data and UI layers
* Mobile-first responsive implementation
* Reusable sections to minimize duplication
* Consistent design system and spacing
* Optimized performance using Next.js features

---

## Future Enhancements

* Authentication & User Accounts
* Shopping Cart Functionality
* Product Details Page
* Wishlist Management
* API Integration
* Payment Gateway Integration
* Product Filtering & Search
* State Management using Redux Toolkit
* Backend Integration

---

## Author

**Prachi Tripathi**

Frontend Developer

Built as part of a Frontend Development Assignment to demonstrate expertise in:

* React.js
* Next.js
* TypeScript
* Tailwind CSS
* Responsive Web Development
* Component Architecture
* Modern Frontend Engineering Practices
