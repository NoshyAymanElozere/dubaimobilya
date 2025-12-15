# Modern E-Commerce Furniture Store 🛋️

A fully functional, multilingual e-commerce website built with Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui.

## ✨ Features

- 🌍 **Multi-language Support**: English, Arabic (RTL), and Turkish
- 🛒 **Shopping Cart**: Fully functional cart with persistent storage
- 📱 **Responsive Design**: Works seamlessly on all devices
- ✨ **Smooth Animations**: Lightweight Framer Motion animations
- 🔍 **Image Zoom**: Product gallery with zoom functionality
- 🎨 **Modern UI**: Built with shadcn/ui components
- 📦 **6 Product Categories**:
  - TV Units
  - Corner Units
  - Book Sets
  - Dining Rooms
  - Bedrooms
  - Wedding Packages

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Internationalization**: next-intl
- **State Management**: Zustand
- **Icons**: Lucide React

## 📁 Project Structure

```
ecommerce-store/
├── app/
│   ├── [locale]/                 # Localized routes
│   │   ├── layout.tsx            # Locale layout with i18n
│   │   ├── page.tsx              # Homepage
│   │   ├── categories/           # All categories page
│   │   ├── category/[categoryId]/# Category-specific products
│   │   └── product/[productId]/  # Product detail page
│   ├── globals.css               # Global styles and animations
│   └── layout.tsx                # Root layout
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── cart-sheet.tsx            # Shopping cart sidebar
│   ├── header.tsx                # Navigation header
│   ├── language-switcher.tsx    # Language selector
│   ├── product-card.tsx          # Product card component
│   └── product-gallery.tsx       # Image gallery with zoom
├── data/
│   └── products.ts               # Mock product data
├── messages/
│   ├── en.json                   # English translations
│   ├── ar.json                   # Arabic translations
│   └── tr.json                   # Turkish translations
├── store/
│   └── cart.ts                   # Zustand cart store
├── types/
│   └── index.ts                  # TypeScript types
├── i18n.ts                       # i18n configuration
└── middleware.ts                 # Locale middleware
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
