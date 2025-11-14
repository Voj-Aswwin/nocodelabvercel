# ByteLearn - Micro Learning for No-Code Tools

A bite-sized learning app that teaches users no-code tools—such as Cursor, Glide, Windsurf, and Design Thinking concepts—through micro-cards that combine learning, quizzes, and audiovisual engagement.

## Features

- 🎓 **Micro-Learning Cards**: Bite-sized concept and quiz cards
- 🔥 **Daily Streaks**: Track your learning consistency
- 🏆 **Achievements**: Unlock badges as you progress
- 📊 **Statistics Dashboard**: View your learning progress
- 🎯 **Daily Goals**: Set and track daily learning targets
- ⚡ **XP System**: Earn points for completing cards and courses
- 🎨 **Beautiful UI**: Duolingo-inspired design with smooth animations
- 🎭 **Mascot Character**: Friendly owl companion
- 🔊 **Sound Effects**: Engaging audio feedback
- 🌓 **Dark Mode**: Full dark mode support
- 📱 **Responsive**: Works on all devices

## Tech Stack

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Confetti** - Celebration effects

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Deployment

This app is ready to deploy on Vercel:

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will auto-detect Next.js and deploy automatically

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── stats/             # Statistics dashboard
│   └── course/            # Course pages
├── components/            # React components
│   ├── Mascot.tsx        # Animated mascot
│   ├── CourseCard.tsx    # Course card component
│   ├── QuizCard.tsx      # Quiz card component
│   └── ...
├── data/                  # JSON data files
│   ├── courses.json      # Course definitions
│   └── *-cards.json      # Card content
├── lib/                   # Utility functions
│   ├── storage.ts        # localStorage helpers
│   ├── stats.ts          # Statistics tracking
│   └── sounds.ts        # Sound effects
└── types/                # TypeScript types
```

## License

MIT
