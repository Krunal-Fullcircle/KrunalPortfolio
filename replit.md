# Overview

This is a personal portfolio website for Krunal Bharatbhai Pabari, a Software Engineer specializing in full-stack development, GenAI, and competitive programming. The application is built as a modern single-page React application with a Node.js/Express backend, showcasing professional experience, projects, skills, achievements, and educational background. The portfolio includes features like resume downloads, contact information, and links to various coding profiles.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Framework**: shadcn/ui components built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom CSS variables for theming support (light/dark mode)
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management with custom query client configuration
- **Component Structure**: Modular component architecture with separate sections for each portfolio area (hero, about, experience, projects, skills, achievements, education, contact)

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Structure**: RESTful API with a single endpoint for resume downloads
- **File Serving**: Static file serving for resume PDF downloads from attached_assets directory
- **Development Tools**: Custom Vite integration for development mode with HMR support

## Data Management
- **Database**: PostgreSQL configured with Drizzle ORM
- **Schema**: User management schema with username/password fields using UUID primary keys
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development
- **Migrations**: Drizzle Kit for database schema management and migrations

## Development and Build Configuration
- **Build System**: Vite for frontend bundling, esbuild for server bundling
- **TypeScript**: Strict configuration with path mapping for clean imports
- **Development Server**: Integrated Vite dev server with Express backend proxy
- **Asset Management**: Centralized asset handling with alias resolution

## UI/UX Design Patterns
- **Design System**: Consistent theming with CSS custom properties
- **Responsive Design**: Mobile-first approach with Tailwind responsive utilities
- **Component Library**: Comprehensive set of reusable UI components (buttons, cards, dialogs, forms, etc.)
- **Navigation**: Smooth scrolling navigation with fixed header and mobile-responsive menu
- **Animations**: CSS transitions and transforms for enhanced user experience

# External Dependencies

## Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Router (Wouter)
- **Build Tools**: Vite, TypeScript, esbuild for production builds
- **State Management**: TanStack React Query for server state and caching

## UI and Styling
- **Component Library**: Radix UI primitives for accessible component foundations
- **Styling**: Tailwind CSS with PostCSS for utility-first styling
- **Icons**: Lucide React for consistent iconography
- **Utilities**: class-variance-authority and clsx for conditional styling

## Backend Services
- **Database**: Neon Database (PostgreSQL) with connection pooling
- **ORM**: Drizzle ORM with Drizzle Kit for migrations and schema management
- **Validation**: Zod for runtime type validation and schema validation

## Development and Quality Tools
- **Development**: Replit-specific plugins for development environment integration
- **Session Management**: connect-pg-simple for PostgreSQL session storage
- **Date Utilities**: date-fns for date manipulation and formatting
- **Form Handling**: React Hook Form with Hookform resolvers for form validation

## External Integrations
- **File Storage**: Local file system for resume PDF storage and downloads
- **Email Integration**: Mailto links for direct email contact
- **Social Profiles**: External links to LinkedIn, GitHub, LeetCode, and CodeChef profiles