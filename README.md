# EKO - AI Twin Creator

Create your own AI twin that mirrors your tone, thinking, and communication style. Train a digital version of yourself and chat with it in real-time.

## Features

- **AI Twin Creation**: Upload your writing samples to train a personalized AI model
- **Real-time Chat**: Interact with your AI twin through an intuitive chat interface
- **Continuous Learning**: Improve your AI twin's accuracy over time with additional training
- **Modern UI**: Beautiful, responsive interface built with React and Tailwind CSS
- **Secure Authentication**: User authentication and data management with Supabase

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager
- Git

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd EKO
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```
Edit the `.env` file with your Supabase credentials and other configuration.

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with shadcn/ui components
- **Animations**: Framer Motion
- **3D Graphics**: Three.js with React Three Fiber
- **Backend**: Supabase (Authentication & Database)
- **State Management**: Zustand
- **Routing**: React Router DOM
- **Form Handling**: React Hook Form with Zod validation
- **Data Fetching**: TanStack Query

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── stores/             # Zustand state stores
├── lib/                # Utility functions
├── integrations/       # Third-party integrations
└── assets/             # Static assets
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Developer

**Jaydeep Nitin Gedam** - Lead Developer

## License

This project is licensed under the MIT License.