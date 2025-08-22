# Japura Xtreme 2.0 🦇

A modern, dark-themed hackathon platform built with Next.js, featuring a Gotham-inspired design with animated backgrounds, bat signals, and floating bats. This project combines cutting-edge web technologies to create an immersive experience for participants.

## 🚀 Features

- **Dark Gotham Theme**: Immersive dark UI with bat-inspired animations
- **Animated Background**: Dynamic background effects with floating bats
- **Responsive Design**: Mobile-first approach with smooth animations
- **Firebase Integration**: Real-time data management and authentication
- **Modern UI Components**: Built with Radix UI and Tailwind CSS
- **TypeScript**: Full type safety throughout the application
- **Framer Motion**: Smooth page transitions and animations

## 🛠️ Tech Stack

- **Framework**: Next.js 15.2.4
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.1.9
- **UI Components**: Radix UI
- **Animations**: Framer Motion
- **Backend**: Firebase (Auth, Firestore)
- **Package Manager**: pnpm
- **Form Handling**: React Hook Form + Zod validation

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 18 or higher)
- **pnpm** (recommended) or npm
- **Firebase account** (for backend services)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd japura-xtreme
```

### 2. Install Dependencies

```bash
# Using pnpm (recommended)
pnpm install

# Or using npm
npm install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory with your Firebase configuration:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 4. Run the Development Server

```bash
# Using pnpm
pnpm dev

# Or using npm
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📁 Project Structure

```
japura-xtreme/
├── app/                    # Next.js app directory
│   ├── events/            # Events page
│   ├── leaderboard/       # Leaderboard page
│   ├── register/          # Registration page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── animated-background.tsx
│   ├── bat-signal.tsx
│   ├── floating-bats.tsx
│   └── ...
├── lib/                  # Utility libraries
│   ├── firebase.ts       # Firebase configuration
│   └── utils.ts          # Utility functions
├── hooks/                # Custom React hooks
├── public/               # Static assets
└── styles/               # Additional styles
```

## 🎨 Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## 🔧 Configuration

### Firebase Setup

1. Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication and Firestore
3. Get your project configuration from Project Settings
4. Add the configuration to your `.env.local` file

### Tailwind CSS

The project uses Tailwind CSS v4 with custom configurations. The main configuration is in `tailwind.config.js`.

## 🎭 Key Components

- **AnimatedBackground**: Creates the dynamic background effect
- **BatSignal**: Animated bat signal component
- **FloatingBats**: Floating bat animations
- **PageTransition**: Smooth page transitions
- **EventCard**: Displays event information
- **LeaderboardTable**: Shows participant rankings

## 🌙 Theme

The application features a dark Gotham-inspired theme with:
- Dark color palette
- Glowing accent colors
- Bat-themed animations
- Smooth transitions
- Responsive design

## 📱 Pages

- **Home** (`/`): Landing page with hero section
- **Events** (`/events`): List of hackathon events
- **Leaderboard** (`/leaderboard`): Participant rankings
- **Register** (`/register`): Registration form

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

The project can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Troubleshooting

### Common Issues

1. **Dependencies not installing**: Try clearing cache and reinstalling
   ```bash
   pnpm store prune
   pnpm install
   ```

2. **Firebase connection issues**: Verify your environment variables are correct

3. **Build errors**: Ensure all TypeScript types are properly defined

4. **Animation performance**: Check if hardware acceleration is enabled in your browser

### Performance Optimization

The application includes several performance optimizations:

- **Reduced Motion Support**: Automatically detects and respects `prefers-reduced-motion` user preference
- **Device Performance Detection**: Automatically reduces animations on lower-end devices
- **Intersection Observer**: Animations pause when not visible on screen
- **Optimized Particle System**: Reduced particle count and simplified rendering
- **Limited Infinite Animations**: Fewer continuous animations to reduce CPU usage

#### Performance Tips

1. **Enable Hardware Acceleration**: Ensure your browser has hardware acceleration enabled
2. **Close Other Tabs**: Reduce memory usage by closing unnecessary browser tabs
3. **Use Modern Browser**: Chrome, Firefox, Safari, or Edge for best performance
4. **Check Device Settings**: Enable "Reduce Motion" in your OS accessibility settings if experiencing issues

#### Performance Controls

The app automatically adjusts based on:
- User's motion preferences (`prefers-reduced-motion`)
- Device capabilities (CPU cores, memory)
- Network conditions (`prefers-reduced-data`)
- Screen visibility (Intersection Observer)

### Getting Help

If you encounter any issues:
1. Check the [Issues](../../issues) page
2. Create a new issue with detailed information
3. Include your environment details and error messages

## 🎯 Roadmap

- [ ] Real-time notifications
- [ ] Advanced leaderboard features
- [ ] Team management system
- [ ] Live streaming integration
- [ ] Mobile app version

---

**Built with ❤️ for the Gotham coding community**
