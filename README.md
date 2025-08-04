# ThemeApp - Dynamic Multi-Theme React Application

A modern, responsive React application showcasing dynamic theme switching with real-time layout changes, beautiful typography, and seamless user experience across all devices.

![ThemeApp Preview](https://via.placeholder.com/800x400/2563eb/ffffff?text=ThemeApp+Preview)

## ✨ Features

- **🎨 Multi-Theme System**: Three distinct themes (Minimalist, Dark Professional, Colorful Creative)
- **📱 Responsive Design**: Optimized for mobile, tablet, and desktop
- **🔄 Dynamic Layouts**: Layout changes based on selected theme (Default, Sidebar, Grid)
- **💾 Persistent Preferences**: Theme selection saved to localStorage
- **⚡ Fast Performance**: Built with Vite for lightning-fast development and builds
- **🎯 Type Safety**: Full TypeScript support with strict type checking
- **🎭 Smooth Transitions**: CSS transitions for seamless theme switching
- **📦 Product Showcase**: Dynamic product display with mock API integration

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- pnpm (recommended) or npm/yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd theme-app

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The application will be available at `http://localhost:5173`

## 🏗️ Project Structure

```
theme-app/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.tsx      # Navigation and theme switcher
│   │   ├── ProductCard.tsx # Product display component
│   │   ├── Sidebar.tsx     # Sidebar layout component
│   │   ├── LoadingMessage.tsx
│   │   └── ErrorMessage.tsx
│   ├── pages/              # Route components
│   │   ├── Home.tsx        # Main product showcase
│   │   ├── About.tsx       # About page
│   │   └── Contact.tsx     # Contact page
│   ├── context/            # React context providers
│   │   ├── ThemeContext.tsx     # Theme configuration
│   │   └── ThemeContextObject.tsx
│   ├── hooks/              # Custom React hooks
│   │   ├── useTheme.tsx    # Theme management hook
│   │   └── useProducts.tsx # Product data hook
│   ├── types/              # TypeScript type definitions
│   │   └── index.tsx       # Shared interfaces
│   ├── App.tsx             # Main application component
│   └── main.tsx           # Application entry point
├── public/                 # Static assets
├── package.json           # Dependencies and scripts
└── vite.config.ts         # Vite configuration
```

## 🎨 Themes

### 1. Minimalist Theme
- **Style**: Clean, modern, professional
- **Colors**: Blue primary, slate grays, white background
- **Layout**: Default grid layout
- **Font**: Inter (system font)

### 2. Dark Professional Theme
- **Style**: Sophisticated, professional, high contrast
- **Colors**: Amber primary, dark grays, charcoal background
- **Layout**: Sidebar navigation
- **Font**: Georgia serif

### 3. Colorful Creative Theme
- **Style**: Vibrant, playful, creative
- **Colors**: Pink primary, purple secondary, yellow background
- **Layout**: Wide grid layout
- **Font**: Cursive primary, system fallback

## 🛠️ Technical Stack

- **Frontend**: React 19 with TypeScript
- **Styling**: Tailwind CSS v4
- **Routing**: React Router v7
- **Build Tool**: Vite
- **Package Manager**: pnpm
- **Linting**: ESLint with TypeScript rules

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

Each theme adapts its layout and typography based on screen size.

## 🎯 Key Components

### ThemeProvider
Central theme management with:
- Theme persistence via localStorage
- Dynamic CSS variable injection
- Smooth transition animations

### useTheme Hook
```typescript
const { currentTheme, themeConfig, setTheme, themes } = useTheme();
```

### useProducts Hook
Fetches and manages product data with loading and error states.

## 🚀 Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint

## 🧪 Development

### Adding New Themes

1. Define theme configuration in `src/context/ThemeContext.tsx`
2. Add theme type to `ThemeType` in `src/types/index.tsx`
3. Update theme display names and any theme-specific logic

### Custom Components

Components automatically inherit theme styles through:
- CSS custom properties
- Tailwind CSS classes
- Dynamic inline styles based on themeConfig

## 📦 API Integration

Currently uses mock data for product showcase. To integrate with a real API:

1. Update `useProducts.tsx` hook
2. Replace mock data fetching with actual API calls
3. Handle authentication if required

## 🎨 Customization

### Theme Colors
Edit color values in `src/context/ThemeContext.tsx`:

```typescript
colors: {
  primary: "#your-color",
  secondary: "#your-color",
  // ... other colors
}
```

### Fonts
Update font families in theme configurations:

```typescript
fonts: {
  primary: "Your-Font, sans-serif",
  secondary: "Your-Font, serif",
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♂️ Support

For questions or support, please open an issue on the GitHub repository.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
