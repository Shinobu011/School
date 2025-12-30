# Qena STEM School Website

A modern, responsive website for Qena STEM School built with Next.js, React, and Framer Motion.

## Features

- 🎨 Modern and beautiful UI design
- 🌓 Dark mode support
- 📱 Fully responsive design
- ✨ Smooth animations with Framer Motion
- 🎯 Sections: Home, Laboratories, Gallery, Awards, Alumni, and Clubs
- 🚀 Fast and optimized performance

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the School directory:
```bash
cd School
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
School/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── LaboratoriesSection.tsx
│   ├── GallerySection.tsx
│   ├── AwardsSection.tsx
│   ├── AlumniSection.tsx
│   ├── ClubsSection.tsx
│   ├── Footer.tsx
│   └── ThemeToggle.tsx
├── contexts/
│   └── ThemeContext.tsx
└── ...
```

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **React Icons** - Additional icons

## Customization

You can customize the content by editing the component files:
- Update school information in `components/Footer.tsx`
- Modify laboratory details in `components/LaboratoriesSection.tsx`
- Change gallery images in `components/GallerySection.tsx`
- Update alumni information in `components/AlumniSection.tsx`
- Modify club details in `components/ClubsSection.tsx`

## License

This project is created for Qena STEM School.

