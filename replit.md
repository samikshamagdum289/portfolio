# Personal Portfolio Website

## Overview

This is a modern, responsive personal portfolio website showcasing a Computer Science student's profile, skills, projects, and experience. The application features a clean, professional design with smooth animations and a contact form for potential employers and collaborators to reach out.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: Radix UI components with shadcn/ui design system for accessibility and consistency
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **State Management**: TanStack Query for server state management and caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Animations**: CSS transitions and Intersection Observer API for scroll-based animations

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **API Design**: RESTful API endpoints for contact form submission and data retrieval
- **Middleware**: Custom logging middleware for API request tracking
- **Error Handling**: Centralized error handling with proper HTTP status codes

### Data Storage
- **Database**: PostgreSQL with Neon serverless database
- **ORM**: Drizzle ORM for type-safe database operations and migrations
- **Schema**: Shared schema definitions between client and server using Zod
- **Fallback Storage**: In-memory storage implementation for development/testing

### Authentication & Security
- **Input Validation**: Zod schemas for runtime type checking and validation
- **CORS**: Configured for secure cross-origin requests
- **Error Sanitization**: Proper error message handling to prevent information leakage

### Development & Deployment
- **Development Server**: Vite dev server with HMR (Hot Module Replacement)
- **Production Build**: Optimized builds with code splitting and asset optimization
- **Static Assets**: Served through Express in production mode
- **Environment Configuration**: Environment variables for database connections and API keys

### Component Architecture
- **Design System**: Modular UI components with consistent styling and behavior
- **Layout Components**: Responsive navigation, hero section, and footer
- **Content Sections**: About, skills, projects, experience, and contact sections
- **Form Components**: Reusable form controls with validation and error handling

## External Dependencies

### Database & Storage
- **Neon Database**: Serverless PostgreSQL database for production data storage
- **Drizzle Kit**: Database migration and schema management tools

### UI & Styling
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Web fonts (Inter, JetBrains Mono) for typography

### Development Tools
- **TanStack Query**: Data fetching, caching, and synchronization
- **React Hook Form**: Performant forms with easy validation
- **Zod**: TypeScript-first schema validation
- **Class Variance Authority**: Utility for managing component variants

### Build & Development
- **Vite**: Fast build tool with excellent TypeScript support
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer
- **TypeScript**: Static type checking and enhanced developer experience

### Third-party Integrations
- **Replit Integration**: Development environment optimizations for Replit platform
- **Wouter**: Minimalist routing library for single-page application navigation